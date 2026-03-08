
import React, { useEffect, useRef, useState } from 'react';
import { logger } from '../../utils/logger';

type MetaBallsProps = {
  color?: string;
  cursorBallColor?: string;
  ballCount?: number;
  animationSize?: number;
  enableMouseInteraction?: boolean;
  hoverSmoothness?: number;
  className?: string;
};

function parseHexColor(hex: string): [number, number, number] {
  if (!hex || typeof hex !== 'string') return [1, 1, 1];
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16) / 255;
  const g = parseInt(c.substring(2, 4), 16) / 255;
  const b = parseInt(c.substring(4, 6), 16) / 255;
  return [isNaN(r) ? 1 : r, isNaN(g) ? 1 : g, isNaN(b) ? 1 : b];
}

const vertex = `#version 300 es
precision highp float;
layout(location = 0) in vec2 position;
void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = `#version 300 es
precision highp float;
uniform vec3 iResolution;
uniform vec3 iMouse;
uniform vec3 iColor;
uniform vec3 iCursorColor;
uniform float iAnimationSize;
uniform int iBallCount;
uniform vec3 iMetaBalls[50];

out vec4 outColor;

float getMetaBallValue(vec2 c, float r, vec2 p) {
    vec2 d = p - c;
    float dist2 = dot(d, d);
    return (r * r) / dist2;
}

void main() {
    vec2 fc = gl_FragCoord.xy;
    float m1 = 0.0;
    for (int i = 0; i < 50; i++) {
        if (i >= iBallCount) break;
        m1 += getMetaBallValue(iMetaBalls[i].xy, iMetaBalls[i].z, fc);
    }
    float m2 = getMetaBallValue(iMouse.xy, 40.0, fc); 
    float total = m1 + m2;
    float f = smoothstep(0.95, 1.05, total);
    vec3 cFinal = vec3(0.0);
    if (total > 0.01) {
       float alpha1 = m1 / total;
       float alpha2 = m2 / total;
       cFinal = iColor * alpha1 + iCursorColor * alpha2;
    }
    outColor = vec4(cFinal, f);
}
`;

type Ball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

const MetaBalls: React.FC<MetaBallsProps> = ({
  color = '#C59401',
  cursorBallColor = '#ffffff',
  ballCount = 10,
  animationSize = 30, 
  enableMouseInteraction = true,
  hoverSmoothness = 0.1,
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            setIsVisible(entry.isIntersecting);
        },
        { threshold: 0.01 }
    );

    if (containerRef.current) {
        observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    let gl: any;
    let renderer: any;
    let program: any;
    
    const balls: Ball[] = [];
    const mousePos = { x: -1000, y: -1000 };
    const currentMouse = { x: -1000, y: -1000 };
    
    let handleResize: (() => void) | null = null;
    let handleMouseMove: ((e: MouseEvent) => void) | null = null;

    const init = async () => {
      try {
        // @ts-ignore
        const { Renderer, Program, Mesh, Triangle, Vec3 } = await import('ogl');

        const container = containerRef.current;
        if (!container) return;

        renderer = new Renderer({
          dpr: Math.min(window.devicePixelRatio, 2), // Cap DPR
          alpha: true,
          premultipliedAlpha: false,
          depth: false, // Disable depth buffer for simple 2D
        });
        gl = renderer.gl;
        gl.clearColor(0, 0, 0, 0);
        container.appendChild(gl.canvas);

        gl.canvas.style.display = 'block';
        gl.canvas.style.width = '100%';
        gl.canvas.style.height = '100%';

        const geometry = new Triangle(gl);
        const [r1, g1, b1] = parseHexColor(color);
        const [r2, g2, b2] = parseHexColor(cursorBallColor);

        const width = container.clientWidth;
        const height = container.clientHeight;
        
        for (let i = 0; i < 50; i++) {
           balls.push({
             x: Math.random() * width,
             y: Math.random() * height,
             vx: (Math.random() - 0.5) * 1.5,
             vy: (Math.random() - 0.5) * 1.5,
             radius: 20 + Math.random() * 20
           });
        }

        const metaBallsUniform: any[] = [];
        for (let i = 0; i < 50; i++) {
          metaBallsUniform.push(new Vec3(0, 0, 0));
        }

        program = new Program(gl, {
          vertex,
          fragment,
          uniforms: {
            iResolution: { value: new Vec3(width, height, 0) },
            iMouse: { value: new Vec3(0, 0, 0) },
            iColor: { value: new Vec3(r1, g1, b1) },
            iCursorColor: { value: new Vec3(r2, g2, b2) },
            iAnimationSize: { value: animationSize },
            iBallCount: { value: ballCount },
            iMetaBalls: { value: metaBallsUniform },
          },
          transparent: true,
          depthTest: false,
        });

        const mesh = new Mesh(gl, { geometry, program });

        handleResize = () => {
           if (!container) return;
           const w = container.clientWidth;
           const h = container.clientHeight;
           renderer.setSize(w, h);
           if(program) {
             program.uniforms.iResolution.value.set(w, h, 0);
           }
        };
        window.addEventListener('resize', handleResize);
        handleResize(); 

        handleMouseMove = (e: MouseEvent) => {
           if (!container) return;
           const rect = container.getBoundingClientRect();
           const x = e.clientX - rect.left;
           const y = e.clientY - rect.top;
           mousePos.x = x;
           mousePos.y = gl.canvas.height - y; 
        };
        
        if(enableMouseInteraction) {
           window.addEventListener('mousemove', handleMouseMove);
        }

        const update = () => {
          if (!isVisible) {
              animationFrameId = requestAnimationFrame(update);
              return;
          }

          animationFrameId = requestAnimationFrame(update);
          const w = gl.canvas.width;
          const h = gl.canvas.height;

          for (let i = 0; i < ballCount; i++) {
             const b = balls[i];
             b.x += b.vx;
             b.y += b.vy;

             if (b.x < b.radius) { b.x = b.radius; b.vx *= -1; } 
             else if (b.x > w - b.radius) { b.x = w - b.radius; b.vx *= -1; }

             if (b.y < b.radius) { b.y = b.radius; b.vy *= -1; } 
             else if (b.y > h - b.radius) { b.y = h - b.radius; b.vy *= -1; }

             metaBallsUniform[i].set(b.x, b.y, b.radius);
          }

          currentMouse.x += (mousePos.x - currentMouse.x) * hoverSmoothness;
          currentMouse.y += (mousePos.y - currentMouse.y) * hoverSmoothness;
          program.uniforms.iMouse.value.set(currentMouse.x, currentMouse.y, 0);

          renderer.render({ scene: mesh });
        };
        
        animationFrameId = requestAnimationFrame(update);

      } catch (err) {
        logger.error("MetaBalls Failed", err);
      }
    };

    init();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (handleMouseMove) window.removeEventListener('mousemove', handleMouseMove);
      
      const container = containerRef.current;
      if (container && gl && gl.canvas) {
          if (container.contains(gl.canvas)) container.removeChild(gl.canvas);
          const ext = gl.getExtension('WEBGL_lose_context');
          if (ext) ext.loseContext();
      }
    };
  }, [color, cursorBallColor, ballCount, animationSize, enableMouseInteraction, hoverSmoothness, isVisible]);

  return <div ref={containerRef} className={`absolute inset-0 w-full h-full ${className}`} />;
};

export default MetaBalls;
