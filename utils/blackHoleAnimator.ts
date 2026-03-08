
import { logger } from './logger';

interface AnimatorConfig {
  holeSelector: string;
  triggerSelector: string | null;
  mode: 'center' | 'click' | 'selector';
  rasterScale: number;
  minDuration: number;
  maxDuration: number;
  baseOmega: number;
  kSpin: number;
  radialEaseBeta: number;
  staggerDelay: number;
  jitter: number;
  maxConcurrent: number;
  lowPowerMaxConcurrent: number;
  maxElementsToAnimate: number;
  particleEnabled: boolean;
  prefersReducedMotionFallback: boolean;
  debug: boolean;
}

const CONFIG: AnimatorConfig = {
  holeSelector: '#blackhole',
  triggerSelector: null,
  mode: 'center',
  rasterScale: 0.125,
  minDuration: 900,
  maxDuration: 2200,
  baseOmega: 0.035,
  kSpin: 0.5,
  radialEaseBeta: 1.2,
  staggerDelay: 24,
  jitter: 40,
  maxConcurrent: 48,
  lowPowerMaxConcurrent: 18,
  maxElementsToAnimate: 300,
  particleEnabled: true,
  prefersReducedMotionFallback: true,
  debug: false,
};

interface CloneTask {
  node: HTMLElement;
  original: HTMLElement;
  rect: DOMRect;
  initialRadius: number;
  omega0: number;
  duration: number;
  startTime: number;
  phi: number;
}

class BlackHoleAnimator {
  private clones: CloneTask[] = [];
  private activeClones: Set<CloneTask> = new Set();
  private overlay: HTMLElement | null = null;
  private rAFId: number | null = null;
  private holeCenter = { x: 0, y: 0 };
  private globalStartTime = 0;
  private isLowPower = false;
  private isPaused = false;
  private resizeHandler: (() => void) | null = null;
  public activeCount = 0;

  constructor() {
    this.checkCapabilities();
    if (typeof window !== 'undefined') {
        this.resizeHandler = () => {
            if (this.rAFId) {
                this.cancel();
            }
        };
        window.addEventListener('resize', this.resizeHandler);
    }
  }

  private checkCapabilities() {
    const hc = (navigator as any).hardwareConcurrency || 4;
    // @ts-ignore
    const dm = (navigator as any).deviceMemory || 4;
    
    if (hc <= 2 || dm <= 1.5) {
      this.isLowPower = true;
    }
  }

  public suck(options?: Partial<AnimatorConfig>) {
    Object.assign(CONFIG, options || {});

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && CONFIG.prefersReducedMotionFallback) {
      this.runReducedMotionFallback();
      return;
    }

    const holeEl = document.querySelector(CONFIG.holeSelector);
    if (!holeEl) {
      logger.error('Hole not found');
      return;
    }
    const hRect = holeEl.getBoundingClientRect();
    this.holeCenter = {
      x: hRect.left + hRect.width / 2 + window.scrollX,
      y: hRect.top + hRect.height / 2 + window.scrollY
    };

    if (CONFIG.mode === 'click' && (window as any).lastClickEvent) {
        this.holeCenter.x = (window as any).lastClickEvent.pageX;
        this.holeCenter.y = (window as any).lastClickEvent.pageY;
    }

    const candidates = Array.from(document.body.querySelectorAll('*')) as HTMLElement[];
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    const targets: { el: HTMLElement, rect: DOMRect, area: number, center: {x:number, y:number} }[] = [];

    for (const el of candidates) {
       if (el === holeEl || el.contains(holeEl)) continue;
       if (CONFIG.triggerSelector && el.matches(CONFIG.triggerSelector)) continue;
       if (el.hasAttribute('data-no-suck')) continue;
       if (el.getAttribute('aria-hidden') === 'true') continue;
       if (!el.offsetParent) continue; 
       
       const style = window.getComputedStyle(el);
       if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;

       if (el.tagName === 'BODY' || el.tagName === 'HTML' || el.id === 'root') continue;
       
       const hasBg = style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent';
       const hasText = el.innerText.trim().length > 0 && el.children.length === 0;
       const isMedia = el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'SVG' || el.tagName === 'CANVAS';
       
       if (!hasBg && !hasText && !isMedia) continue;

       const rect = el.getBoundingClientRect();
       if (rect.width === 0 || rect.height === 0) continue;

       if (rect.left >= hRect.left && rect.right <= hRect.right && rect.top >= hRect.top && rect.bottom <= hRect.bottom) continue;

       targets.push({
           el,
           rect,
           area: rect.width * rect.height,
           center: {
               x: rect.left + rect.width/2 + scrollX,
               y: rect.top + rect.height/2 + scrollY
           }
       });
    }

    if (targets.length > CONFIG.maxElementsToAnimate) {
        targets.sort((a, b) => b.area - a.area);
        targets.length = CONFIG.maxElementsToAnimate;
    }

    this.overlay = document.createElement('div');
    this.overlay.id = 'bh-overlay';
    Object.assign(this.overlay.style, {
        position: 'fixed',
        inset: '0',
        pointerEvents: 'none',
        zIndex: '9999999',
        overflow: 'hidden'
    });
    document.body.appendChild(this.overlay);

    const medianArea = targets.length > 0 
        ? targets.map(t => t.area).sort((a,b)=>a-b)[Math.floor(targets.length/2)] 
        : 1000;
    const medianAreaNorm = Math.cbrt(medianArea);

    this.clones = targets.map((t, i) => {
        let visual: HTMLElement;
        const useRaster = !this.isLowPower; 
        let rasterSuccess = false;
        
        if (useRaster) {
            try {
                const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                svg.setAttribute('width', t.rect.width.toString());
                svg.setAttribute('height', t.rect.height.toString());
                const foreignObj = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
                foreignObj.setAttribute('width', '100%');
                foreignObj.setAttribute('height', '100%');
                
                const clone = t.el.cloneNode(true) as HTMLElement;
                clone.style.margin = '0';
                clone.style.transform = 'none';
                clone.style.position = 'static';
                
                const div = document.createElement('div');
                div.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
                div.appendChild(clone);
                
                foreignObj.appendChild(div);
                svg.appendChild(foreignObj);

                const svgStr = new XMLSerializer().serializeToString(svg);
                const blob = new Blob([svgStr], {type: 'image/svg+xml;charset=utf-8'});
                const url = URL.createObjectURL(blob);
                
                const img = new Image();
                img.src = url;
                img.style.width = '100%';
                img.style.height = '100%';
                
                visual = document.createElement('div');
                visual.appendChild(img);
                rasterSuccess = true;
            } catch (e) {
                rasterSuccess = false;
            }
        }

        if (!rasterSuccess || !visual!) {
            const clone = t.el.cloneNode(true) as HTMLElement;
            clone.style.margin = '0';
            clone.style.transform = 'none';
            const comp = window.getComputedStyle(t.el);
            clone.style.backgroundColor = comp.backgroundColor;
            clone.style.color = comp.color;
            clone.style.borderRadius = comp.borderRadius;
            clone.style.border = comp.border;
            clone.style.display = 'block'; 
            
            visual = document.createElement('div');
            visual.appendChild(clone);
        }

        Object.assign(visual.style, {
            position: 'absolute',
            left: '0',
            top: '0',
            width: `${t.rect.width}px`,
            height: `${t.rect.height}px`,
            transformOrigin: 'center center',
            transform: `translate3d(${t.rect.left}px, ${t.rect.top}px, 0)`,
            willChange: 'transform, opacity',
            pointerEvents: 'none'
        });
        visual.setAttribute('data-bh-clone', 'true');
        this.overlay!.appendChild(visual);

        t.el.style.visibility = 'hidden';
        t.el.setAttribute('aria-hidden', 'true');

        const dx = t.center.x - this.holeCenter.x;
        const dy = t.center.y - this.holeCenter.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const phi0 = Math.atan2(dy, dx);
        const areaNorm = Math.cbrt(t.area);
        
        const sizeFactor = Math.min(Math.max(areaNorm / medianAreaNorm, 0.5), 2.0);
        const duration = Math.max(
            CONFIG.minDuration, 
            Math.min(CONFIG.maxDuration, CONFIG.maxDuration / Math.pow(sizeFactor, 0.33))
        );

        const omega0 = CONFIG.baseOmega * Math.pow(sizeFactor, 0.5); 
        
        return {
            node: visual,
            original: t.el,
            rect: t.rect,
            initialRadius: dist,
            omega0: omega0,
            duration: duration,
            startTime: 0,
            phi: phi0
        };
    });

    this.clones.sort((a, b) => a.initialRadius - b.initialRadius);

    this.clones.forEach((clone, index) => {
        clone.startTime = index * CONFIG.staggerDelay + (Math.random() * CONFIG.jitter * 2 - CONFIG.jitter);
    });

    this.globalStartTime = performance.now();
    this.activeClones.clear();
    this.isPaused = false;
    this.rAFId = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
      if (this.isPaused) {
          this.rAFId = requestAnimationFrame(this.tick);
          return;
      }

      const elapsed = now - this.globalStartTime;
      const maxConcurrent = this.isLowPower ? CONFIG.lowPowerMaxConcurrent : CONFIG.maxConcurrent;
      
      for (const clone of this.clones) {
          if (this.activeClones.has(clone)) continue;

          if (elapsed >= clone.startTime) {
              if (this.activeClones.size < maxConcurrent) {
                  this.activeClones.add(clone);
              }
          }
      }

      this.activeCount = this.activeClones.size;
      const toRemove: CloneTask[] = [];

      for (const clone of this.activeClones) {
          const localT = elapsed - clone.startTime; 
          const u = Math.min(Math.max(localT / clone.duration, 0), 1);
          
          const radius = clone.initialRadius * Math.pow(1 - u, CONFIG.radialEaseBeta);
          const spinFactor = 1 + CONFIG.kSpin * (1 - radius / clone.initialRadius);
          const omega = clone.omega0 * spinFactor;
          
          const dt = 16; 
          clone.phi += omega * dt;

          const x = this.holeCenter.x + radius * Math.cos(clone.phi);
          const y = this.holeCenter.y + radius * Math.sin(clone.phi);

          const easeOut = 1 - Math.pow(1 - u, 3);
          const currentScale = 1 + (CONFIG.rasterScale - 1) * easeOut; 
          
          let opacity = 1;
          if (u > 0.75) {
              const fadeU = (u - 0.75) / 0.25;
              const smooth = fadeU * fadeU * (3 - 2 * fadeU);
              opacity = 1 - smooth;
          }

          const vx = x - window.scrollX - clone.rect.width/2;
          const vy = y - window.scrollY - clone.rect.height/2;
          const rotateDeg = clone.phi * (180 / Math.PI);

          clone.node.style.transform = `translate3d(${vx}px, ${vy}px, 0) rotateZ(${rotateDeg}deg) scale(${currentScale})`;
          clone.node.style.opacity = opacity.toFixed(3);

          if (u >= 1) {
              toRemove.push(clone);
          }
      }

      for (const clone of toRemove) {
          if (clone.node.parentNode) clone.node.parentNode.removeChild(clone.node);
          if (clone.original.parentNode) clone.original.remove(); 
          this.activeClones.delete(clone);
      }
      
      if (toRemove.length > 0) {
          this.clones = this.clones.filter(c => !toRemove.includes(c));
      }

      if (this.clones.length === 0 && this.activeClones.size === 0) {
          this.finish();
      } else {
          this.rAFId = requestAnimationFrame(this.tick);
      }
  }

  public cancel() {
      if (this.rAFId) cancelAnimationFrame(this.rAFId);
      this.rAFId = null;
      this.activeClones.clear();
      
      for (const clone of this.clones) {
          clone.original.style.visibility = '';
          clone.original.removeAttribute('aria-hidden');
          if (clone.node.parentNode) clone.node.parentNode.removeChild(clone.node);
      }
      this.clones = [];

      if (this.overlay) {
          this.overlay.remove();
          this.overlay = null;
      }
  }

  public pause() {
      this.isPaused = true;
  }

  public resume() {
      this.isPaused = false;
  }

  private finish() {
      if (this.rAFId) cancelAnimationFrame(this.rAFId);
      this.rAFId = null;
      if (this.overlay) this.overlay.remove();
  }

  private runReducedMotionFallback() {
      const candidates = Array.from(document.body.querySelectorAll('*')) as HTMLElement[];
      const valid = candidates.filter(el => {
         const style = window.getComputedStyle(el);
         return style.display !== 'none' && style.visibility !== 'hidden' && !el.matches(CONFIG.holeSelector); 
      });

      valid.forEach((el, i) => {
          setTimeout(() => {
              el.style.transition = 'opacity 0.5s ease';
              el.style.opacity = '0';
          }, i * 5);
      });

      setTimeout(() => {
          valid.forEach(el => el.remove());
          this.finish();
      }, valid.length * 5 + 500);
  }
}

export const createBlackHoleAnimator = () => new BlackHoleAnimator();

if (typeof window !== 'undefined') {
    (window as any).blackHoleAnimator = createBlackHoleAnimator();
}
    