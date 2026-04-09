
import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence, PanInfo, animate } from 'framer-motion';
import { useGuidance } from '../../contexts/GuidanceContext';
import { useEasterEgg } from '../../contexts/EasterEggContext';
import { useTheme } from '../../contexts/ThemeContext';
import { THEMES } from '../../constants/themes';
import { getGuidanceForElement } from '../../utils/interactionScanner';
import ThreeRobot, { ThreeRobotHandle } from '../ThreeRobot';
import { Settings, Eye, MousePointer, Move, Type, X, Activity, Play, StopCircle, RotateCcw, ChevronLeft, ChevronRight, Lock, EyeOff, Ghost, Palette, LayoutTemplate } from 'lucide-react';

// --- PRESENTATION DATA ---
interface PresentationStep {
    action: 'speak' | 'click' | 'wait' | 'scroll' | 'end';
    targetId?: string; 
    text?: string;     
    duration?: number; 
    offsetX?: number;  
    offsetY?: number;
}

const PRESENTATION_SEQUENCE: PresentationStep[] = [
    // 1. INTRO
    { action: 'scroll', targetId: 'intro', duration: 800 },
    { action: 'speak', text: "Welcome. I will guide you through the portfolio. You can take control after I finish, or right-click to stop me at any time.", duration: 1000, offsetX: 0, offsetY: 100 },
    
    // 2. ABOUT & TERMINAL
    { action: 'scroll', targetId: 'about', duration: 1000 },
    { action: 'speak', targetId: 'profile-image', text: "This is Abedalraheem. An undergraduate student and builder who believes hardware and software are one and the same.", duration: 2000, offsetX: -350, offsetY: 0 },
    { action: 'speak', targetId: 'about-cv-download', text: "Required personnel data? Download his Curriculum Vitae here.", duration: 2000, offsetX: 250, offsetY: 0 },
    { action: 'speak', targetId: 'terminal-main', text: "He is a programmer at heart. This terminal is real. You can hack it later.", duration: 2000, offsetX: 350, offsetY: -50 },

    // 3. SKILL TREE DEEP DIVE
    { action: 'scroll', targetId: 'skill-tree', duration: 1000 },
    { action: 'speak', targetId: 'skill-tree-title', text: "The Skill Drop. Let's analyze his technical competencies.", duration: 2000, offsetX: 0, offsetY: 250 },
    
    // -> Open Programming
    { action: 'speak', targetId: 'cat-dev', text: "Accessing Programming Sector...", duration: 800, offsetX: 250, offsetY: 0 },
    { action: 'click', targetId: 'cat-dev', duration: 2500 }, 
    { action: 'speak', text: "Here we have the core languages. Python, C++, Linux, and Web Development.", duration: 3000, offsetX: -350, offsetY: 250 },
    
    // -> Open Python
    { action: 'speak', targetId: 'skill-python', text: "Let's examine Python.", duration: 800, offsetX: 250, offsetY: 0 },
    { action: 'click', targetId: 'skill-python', duration: 2000 },
    { action: 'speak', text: "Mastery: 95%. Used for AI, Computer Vision, and backend logic. A critical tool in his arsenal.", duration: 3000, offsetX: 0, offsetY: 300 },
    
    // -> Exit Python
    { action: 'click', targetId: 'skill-back-btn', duration: 1500 },
    // -> Exit Programming
    { action: 'click', targetId: 'skill-back-btn', duration: 1500 },

    // 4. JOURNEY TIMELINE
    { action: 'scroll', targetId: 'journey', duration: 1000 },
    { action: 'speak', targetId: 'journey-init', text: "The System Timeline. It is currently encrypted.", duration: 1000, offsetX: 0, offsetY: -150 },
    { action: 'click', targetId: 'journey-init', duration: 3500 }, 
    { action: 'speak', text: "Decryption successful. Just a little visual flare. Here is his history from Palestine to Qatar.", duration: 3000, offsetX: 400, offsetY: 0 }, 
    { action: 'speak', targetId: 'timeline-item-0', text: "Present day: Studying IT at UDST. Building the future.", duration: 3000, offsetX: -350, offsetY: 0 },
    { action: 'click', targetId: 'journey-close-btn', duration: 1500 },

    // 5. FABRICATION (ALL 3)
    { action: 'scroll', targetId: 'fabrication', duration: 1000 },
    { action: 'speak', targetId: 'fab-origami', text: "Fabrication Lab. First: Origami. He folds complex geometry from single sheets. No cuts.", duration: 3000, offsetX: -200, offsetY: -150 },
    { action: 'speak', targetId: 'fab-hardware', text: "Hardware. This is where he welds, solders, and designs custom PCBs for his robots.", duration: 3000, offsetX: 0, offsetY: -250 },
    { action: 'speak', targetId: 'fab-assemblage', text: "Assemblage. He turns e-waste and scrap into kinetic art sculptures.", duration: 3000, offsetX: 200, offsetY: -150 },

    // 6. IMPACT (QUICK)
    { action: 'scroll', targetId: 'impact', duration: 1000 },
    { action: 'speak', targetId: 'imp-global', text: "Global Protocol: Adapted to 4 different countries and educational systems.", duration: 2000, offsetX: -200, offsetY: 0 },
    { action: 'speak', targetId: 'imp-research', text: "Research Core: Pivoted from LiDAR to Vision AI. Published author.", duration: 2000, offsetX: 0, offsetY: 0 },
    { action: 'speak', targetId: 'imp-uplink', text: "Uplink: Mentoring the next generation of roboticists.", duration: 2000, offsetX: -250, offsetY: 0 },

    // 7. PROJECTS (DEEP DIVE)
    { action: 'scroll', targetId: 'works', duration: 1000 },
    { action: 'speak', targetId: 'proj-vault-btn', text: "The Project Vault. Accessing classified blueprints...", duration: 1000, offsetX: 0, offsetY: -150 },
    { action: 'click', targetId: 'proj-vault-btn', duration: 3000 }, 
    { action: 'wait', duration: 2000 }, 
    { action: 'speak', text: "Many projects found. But let me show you the crown jewel.", duration: 3000, offsetX: 400, offsetY: 0 },
    { action: 'click', targetId: 'proj-self-driving', duration: 3000 },
    { action: 'speak', text: "The Autonomous RC Car. Python-powered. Vision-based navigation. It sees the world like we do.", duration: 4000, offsetX: -300, offsetY: 250 },
    { action: 'click', targetId: 'proj-close-btn', duration: 1500 }, 
    { action: 'click', targetId: 'vault-close-btn', duration: 1500 }, 

    // 8. CONTACT & OUTRO
    { action: 'scroll', targetId: 'contact', duration: 1000 },
    { action: 'speak', text: "Communication channels are open. Email or Call him.", duration: 2000, offsetX: 0, offsetY: -250 },
    { action: 'speak', text: "Okay, you can click on the settings icon.", duration: 2000, offsetX: 0, offsetY: -300 },
    { action: 'end' }
];

const GlobalRobot: React.FC = () => {
  const { 
      isHelpMode, 
      setActiveTarget, 
      activeTarget, 
      robotPreferences, 
      updateRobotPreferences, 
      isRobotHidden, 
      toggleRobotHidden,
      viewMode,
      setViewMode
  } = useGuidance();
  
  const { triggerGlitch, unlockAchievement } = useEasterEgg();
  const { currentTheme, setThemeId } = useTheme();
  
  // Position Logic
  const x = useMotionValue(typeof window !== 'undefined' ? window.innerWidth - 150 : 0);
  const y = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  
  // Visibility & Docking
  const [isDocked, setIsDocked] = useState(false);
  const [isNearTop, setIsNearTop] = useState(false);
  const [horizontalAlign, setHorizontalAlign] = useState<'left' | 'center' | 'right'>('center');
  
  // Context Menu State
  const [showMenu, setShowMenu] = useState(false);
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });

  // Presentation State
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const stepIndexRef = useRef(-1); 
  const activeSequenceId = useRef<number>(0);
  
  // Interaction State (Ghost Mode)
  const [isGhostMode, setIsGhostMode] = useState(false);

  // Mobile Detection
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
      const check = () => setIsMobile(window.innerWidth < 768);
      check();
      window.addEventListener('resize', check);
      return () => window.removeEventListener('resize', check);
  }, []);

  // Physics config
  const springConfig = { 
      stiffness: robotPreferences.reducedMotion ? 80 : 45, 
      damping: robotPreferences.reducedMotion ? 40 : 25, 
      mass: 1.2 
  };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const [robotExpression, setRobotExpression] = useState<'neutral' | 'happy' | 'suspicious' | 'angry' | 'surprised' | 'sad' | 'dizzy' | 'scared'>('neutral');
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  
  // State for Drag Logic
  const [isFrozen, setIsFrozen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<ThreeRobotHandle>(null);

  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastTimeRef = useRef(0);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showBubble = (text: string, duration: number = 0) => {
      setBubbleText(text);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      
      if (duration > 0) {
          bubbleTimerRef.current = setTimeout(() => {
              setBubbleText(null);
          }, duration);
      }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      
      const menuW = 240;
      const menuH = 400;
      let posX = e.clientX;
      let posY = e.clientY;

      if (posX + menuW > window.innerWidth) posX = window.innerWidth - menuW - 20;
      if (posY + menuH > window.innerHeight) posY = window.innerHeight - menuH - 20;

      setMenuPos({ x: posX, y: posY });
      setShowMenu(true);
  };

  useEffect(() => {
      const closeMenu = () => setShowMenu(false);
      if (showMenu) window.addEventListener('click', closeMenu);
      return () => window.removeEventListener('click', closeMenu);
  }, [showMenu]);

  useEffect(() => {
    const handleScroll = () => {
        if (robotPreferences.presentationMode) return;
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const rect = contactSection.getBoundingClientRect();
            const shouldDock = rect.top < window.innerHeight * 0.6;
            setIsDocked(prev => prev !== shouldDock ? shouldDock : prev);
            
            // Special dialogue for Windows OS theme at the end
            if (shouldDock && currentTheme.id === 'windows-os') {
                showBubble("Okay, click the settings. You can see better stuff or new styles or something like that.", 5000);
            }
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, [robotPreferences.presentationMode, currentTheme.id]);

  useEffect(() => {
      if (robotPreferences.presentationMode) return;
      if (activeTarget && !isFrozen) {
          setBubbleText(activeTarget.robot_sentence);
          if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
          if (activeTarget.id.includes('alert') || activeTarget.id.includes('warning')) {
              setRobotExpression('suspicious');
          } else {
              setRobotExpression('neutral'); 
          }
      } else if (!activeTarget && !isFrozen) {
          if (bubbleText) {
              bubbleTimerRef.current = setTimeout(() => {
                  setBubbleText(null);
                  setRobotExpression('neutral');
              }, 500); 
          }
      }
  }, [activeTarget, isFrozen, robotPreferences.presentationMode]);

  useEffect(() => {
    if (isMobile) return; 
    if (!isHelpMode || isRobotHidden) return; 
    if (robotPreferences.presentationMode) return; 

    if (robotPreferences.followMode === 'fixed_right' && !isDocked) {
        x.set(window.innerWidth - 120);
        y.set(window.innerHeight - 120);
        setHorizontalAlign('right');
        setIsNearTop(false);
        return;
    }
    if (robotPreferences.followMode === 'fixed_left' && !isDocked) {
        x.set(120);
        y.set(window.innerHeight - 120);
        setHorizontalAlign('left');
        setIsNearTop(false);
        return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (isFrozen || showMenu) return; 

      const now = Date.now();
      const dt = now - lastTimeRef.current;

      if (dt > 100) { 
          lastTimeRef.current = now;
          lastMousePos.current = { x: e.clientX, y: e.clientY };
      }

      if (isDocked) {
          x.set(window.innerWidth / 2);
          y.set(window.innerHeight - 150);
          return;
      }

      const nearTop = e.clientY < 350;
      setIsNearTop(prev => prev !== nearTop ? nearTop : prev);

      const width = window.innerWidth;
      const bubbleWidth = 300; 
      const edgeThreshold = bubbleWidth / 2 + 80;

      let align: 'left' | 'center' | 'right' = 'center';
      if (e.clientX < edgeThreshold) align = 'left'; 
      else if (e.clientX > width - edgeThreshold) align = 'right'; 
      setHorizontalAlign(prev => prev !== align ? align : prev);

      const currentRobX = x.get();
      const currentRobY = y.get();
      const distToRobot = Math.hypot(e.clientX - currentRobX, e.clientY - currentRobY);

      if (distToRobot < 120) {
          if (containerRef.current) {
              containerRef.current.style.pointerEvents = 'none';
              const elBelow = document.elementFromPoint(e.clientX, e.clientY);
              containerRef.current.style.pointerEvents = 'auto'; 
              const isInteractive = elBelow?.closest('a, button, [role="button"], input, textarea, [data-guidance-target]');
              if (isInteractive) {
                  setIsGhostMode(true);
              } else {
                  setIsGhostMode(false);
              }
          }
      } else {
          setIsGhostMode(false);
      }

      if (robotPreferences.interactionMode === 'hover' && containerRef.current && dt > 100) {
          const prev = containerRef.current.style.pointerEvents;
          containerRef.current.style.pointerEvents = 'none';
          const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;
          containerRef.current.style.pointerEvents = prev;
          const guidance = getGuidanceForElement(el);
          if (guidance?.id !== activeTarget?.id) {
              setActiveTarget(guidance);
          }
      }

      if (distToRobot < 160) return;

      let targetX = e.clientX + 160; 
      let targetY = e.clientY - 40;  

      if (targetX > window.innerWidth - 180) targetX = e.clientX - 160;
      if (targetY > window.innerHeight - 250) targetY = e.clientY + 100;
      if (targetY < 100) targetY = 100;

      x.set(targetX);
      y.set(targetY);
    };

    const handleClickInteraction = (e: MouseEvent) => {
        if (robotPreferences.interactionMode !== 'click') return;
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;
        const guidance = getGuidanceForElement(el);
        if (guidance) {
            setActiveTarget(guidance);
            setTimeout(() => setActiveTarget(null), 8000); 
        } else {
            setActiveTarget(null);
        }
    };

    window.addEventListener('mousemove', handleMouseMove);
    if (robotPreferences.interactionMode === 'click') {
        window.addEventListener('click', handleClickInteraction);
    }

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('click', handleClickInteraction);
    };
  }, [isHelpMode, activeTarget, x, y, setActiveTarget, isFrozen, robotPreferences, isDocked, showMenu, isRobotHidden, isMobile]);

  // --- HELPER FUNCTIONS ---

  const handleBlockerInteract = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragStart = () => {
    setIsFrozen(true);
  };

  const handleDragEnd = () => {
    setIsFrozen(false);
  };

  const getBubbleClasses = () => {
    let alignClass = '-translate-x-1/2 left-1/2'; 
    if (horizontalAlign === 'left') {
        alignClass = 'left-[-40px] origin-top-left'; 
    } else if (horizontalAlign === 'right') {
        alignClass = 'right-[-40px] origin-top-right'; 
    }
    const verticalClass = isNearTop ? 'top-[180px]' : 'bottom-[180px]';
    return `${alignClass} ${verticalClass}`;
  };

  const getTailLeftPos = () => {
    if (horizontalAlign === 'left') return '40px';
    if (horizontalAlign === 'right') return 'calc(100% - 40px)';
    return '50%';
  };

  const getTailPath = () => {
    if (isNearTop) return "M0,25 L20,0 L40,25 Q20,25 0,25 Z";
    return "M0,0 L20,25 L40,0 Q20,0 0,0 Z";
  };

  const handleNextStep = () => {
    if (currentStepIndex < PRESENTATION_SEQUENCE.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
    } else {
        updateRobotPreferences({ presentationMode: false });
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
        setCurrentStepIndex(prev => prev - 1);
    }
  };

  // --- PRESENTATION LOGIC ---
  useEffect(() => {
    if (!robotPreferences.presentationMode) {
      setCurrentStepIndex(-1);
      setBubbleText(null);
      return;
    }

    if (currentStepIndex === -1) {
        setCurrentStepIndex(0);
        return;
    }

    const step = PRESENTATION_SEQUENCE[currentStepIndex];
    if (!step) return;

    const sequenceId = Date.now();
    activeSequenceId.current = sequenceId;

    const execute = async () => {
        if (step.action !== 'wait' && step.text) setBubbleText(step.text);
        else if (step.action === 'scroll' || step.action === 'click') setBubbleText(step.text || "Processing...");

        if (step.action === 'scroll' && step.targetId) {
            const el = document.getElementById(step.targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            await new Promise(r => setTimeout(r, step.duration || 1000));
        }

        if (step.action === 'click' && step.targetId) {
            const el = document.querySelector(`[data-guidance-target="${step.targetId}"]`) as HTMLElement;
            if (el) {
                const rect = el.getBoundingClientRect();
                animate(x, rect.left + rect.width / 2 + (step.offsetX || 200), { duration: 1 });
                animate(y, rect.top + rect.height / 2 + (step.offsetY || 0), { duration: 1 });
                await new Promise(r => setTimeout(r, 1000));
                el.click();
            }
            await new Promise(r => setTimeout(r, step.duration || 1000));
        }

        if (step.action === 'speak') {
            if (step.targetId) {
                const el = document.querySelector(`[data-guidance-target="${step.targetId}"]`) || document.getElementById(step.targetId);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    let tx = rect.left + rect.width/2 + (step.offsetX || 0);
                    let ty = rect.top + rect.height/2 + (step.offsetY || 0);
                    
                    tx = Math.max(100, Math.min(window.innerWidth - 100, tx));
                    ty = Math.max(100, Math.min(window.innerHeight - 100, ty));

                    animate(x, tx, { type: "spring", stiffness: 40 });
                    animate(y, ty, { type: "spring", stiffness: 40 });
                }
            } else if (step.offsetX !== undefined || step.offsetY !== undefined) {
                 const tx = window.innerWidth / 2 + step.offsetX;
                 const ty = window.innerHeight / 2 + step.offsetY;
                 animate(x, tx, { type: "spring", stiffness: 40 });
                 animate(y, ty, { type: "spring", stiffness: 40 });
            }
            
            await new Promise(r => setTimeout(r, step.duration || 3000));
        }

        if (step.action === 'wait') {
            await new Promise(r => setTimeout(r, step.duration || 1000));
        }

        if (step.action === 'end') {
            updateRobotPreferences({ presentationMode: false });
            return;
        }

        if (activeSequenceId.current === sequenceId) {
            handleNextStep();
        }
    };

    execute();

  }, [currentStepIndex, robotPreferences.presentationMode]);

  if (isMobile) return null; 

  if (!isHelpMode) return null;

  if (isRobotHidden && !robotPreferences.presentationMode) {
      return (
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-6 right-24 z-[50]"
          >
              <button 
                onClick={toggleRobotHidden}
                className="w-10 h-10 bg-black/50 hover:bg-black text-gray-500 hover:text-accent border border-white/10 hover:border-accent rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
                title="Summon Assistant"
              >
                  <Ghost size={20} />
              </button>
          </motion.div>
      );
  }

  return (
    <>
        {robotPreferences.presentationMode && (
            <div 
                className="fixed inset-0 z-[99999] cursor-not-allowed bg-transparent"
                onClick={handleBlockerInteract}
                onContextMenu={handleBlockerInteract}
                onWheel={handleBlockerInteract}
                onTouchStart={handleBlockerInteract}
                style={{ touchAction: 'none' }}
                aria-hidden="true"
            />
        )}

        <AnimatePresence>
            <motion.div
                ref={containerRef}
                id="global-robot-container"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                    opacity: (isDocked && !robotPreferences.presentationMode) ? 0 : 1, 
                    scale: (isDocked && !robotPreferences.presentationMode) ? 1.5 : 1, 
                    filter: (isDocked && !robotPreferences.presentationMode) ? "blur(10px)" : "blur(0px)"
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                style={{ 
                    x: springX, 
                    y: springY, 
                    zIndex: 100001,
                    translateX: "-50%",
                    translateY: "-50%",
                    cursor: isFrozen ? 'grab' : 'context-menu',
                    pointerEvents: (isGhostMode || robotPreferences.presentationMode) ? 'none' : 'auto' 
                }}
                drag={robotPreferences.followMode === 'follow' && !robotPreferences.presentationMode} 
                dragMomentum={false}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
                onContextMenu={handleContextMenu} 
                onClick={(e) => {
                    if (!robotPreferences.presentationMode && !isGhostMode && robotRef.current) {
                        robotRef.current.handleRobotClick({ clientX: e.clientX, clientY: e.clientY });
                    }
                }}
                className="fixed top-0 left-0 w-[140px] h-[140px] flex items-center justify-center touch-none overflow-visible"
            >
                <AnimatePresence>
                    {(bubbleText) && (!isDocked || robotPreferences.presentationMode) && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: isNearTop ? -10 : 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className={`absolute z-50 w-[320px] pointer-events-auto ${getBubbleClasses()}`}
                        >
                            <div className={`
                                relative border px-5 py-4 shadow-[0_0_40px_rgba(197,148,1,0.2)] rounded-xl transition-colors duration-300
                                ${robotPreferences.highContrast ? 'bg-black border-white' : 'bg-[#050505] border-accent/60'}
                            `}>
                                <div className="absolute -top-[1px] -left-[1px] w-3 h-3 border-t-2 border-l-2 border-accent"></div>
                                <div className="absolute -top-[1px] -right-[1px] w-3 h-3 border-t-2 border-r-2 border-accent"></div>
                                <div className="absolute -bottom-[1px] -left-[1px] w-3 h-3 border-b-2 border-l-2 border-accent"></div>
                                <div className="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b-2 border-r-2 border-accent"></div>
                                
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-accent animate-pulse rounded-full"></span>
                                            <span className="text-accent font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                                                {robotPreferences.presentationMode ? "ASSIST_MODE" : "GUIDE_MODE"}
                                            </span>
                                        </div>
                                        <span className="text-[9px] font-mono text-gray-600">Active</span>
                                    </div>
                                    <span 
                                        className={`text-gray-200 font-mono leading-relaxed font-medium transition-all duration-300`}
                                        style={{ fontSize: `${robotPreferences.textSize}px` }}
                                    >
                                        {bubbleText}
                                    </span>
                                    
                                    {robotPreferences.presentationMode && (
                                        <div className="flex justify-between items-center mt-2 border-t border-white/5 pt-2">
                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={handlePrevStep}
                                                    disabled={currentStepIndex <= 0}
                                                    className="text-white/50 hover:text-white disabled:opacity-20 pointer-events-auto"
                                                    title="Previous Step"
                                                >
                                                    <ChevronLeft size={16} />
                                                </button>
                                                <button 
                                                    onClick={handleNextStep}
                                                    disabled={currentStepIndex >= PRESENTATION_SEQUENCE.length - 1}
                                                    className="text-white/50 hover:text-white disabled:opacity-20 pointer-events-auto"
                                                    title="Skip Step"
                                                >
                                                    <ChevronRight size={16} />
                                                </button>
                                            </div>
                                            <button 
                                                onClick={() => updateRobotPreferences({ presentationMode: false })}
                                                className="text-[10px] text-red-500 hover:text-white uppercase font-bold tracking-widest border border-red-900 px-2 py-1 rounded bg-red-900/20 pointer-events-auto flex items-center gap-1"
                                            >
                                                <StopCircle size={10} /> STOP
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div 
                                    className={`absolute z-[60] w-[40px] h-[25px] pointer-events-none transition-all duration-300
                                        ${isNearTop ? '-top-[24px]' : '-bottom-[24px]'}
                                    `}
                                    style={{
                                        left: getTailLeftPos(),
                                        transform: 'translateX(-50%)'
                                    }}
                                >
                                    <svg width="40" height="25" viewBox="0 0 40 25" style={{ display: 'block' }}>
                                        <path 
                                            d={getTailPath()} 
                                            fill={robotPreferences.highContrast ? "#000" : "#050505"}
                                            stroke={robotPreferences.highContrast ? "#fff" : "var(--color-accent)"}
                                            strokeWidth="1" 
                                            strokeOpacity="0.6" 
                                            strokeLinejoin="round"
                                        />
                                        <rect 
                                            x="0" 
                                            y={isNearTop ? 23 : -2} 
                                            width="40" 
                                            height="4" 
                                            fill={robotPreferences.highContrast ? "#000" : "#050505"}
                                            stroke="none" 
                                        />
                                    </svg>
                                </div>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div 
                    className="w-[250px] h-[250px] relative z-20 pointer-events-none flex items-center justify-center absolute"
                    animate={{
                        x: shake ? (Math.random() - 0.5) * shake * 2 : 0,
                        y: shake ? (Math.random() - 0.5) * shake * 2 : 0
                    }}
                    transition={{ duration: 0.05 }}
                >
                    <ThreeRobot 
                        ref={robotRef}
                        expression={robotExpression} 
                        disableInteraction={robotPreferences.presentationMode} 
                    />
                </motion.div>
            </motion.div>
        </AnimatePresence>

        <AnimatePresence>
            {showMenu && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="fixed z-[100002] w-72 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden font-mono"
                    style={{ 
                        left: menuPos.x, 
                        top: menuPos.y 
                    }}
                    onClick={(e) => e.stopPropagation()} 
                >
                    <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-accent">
                            <Settings size={14} />
                            <span className="text-xs font-bold tracking-widest">CONFIG</span>
                        </div>
                        <button onClick={() => setShowMenu(false)} className="text-gray-500 hover:text-white">
                            <X size={14} />
                        </button>
                    </div>

                    <div className="p-3 space-y-3 max-h-[60vh] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20">
                        {/* VIEW MODE TOGGLE */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs text-gray-400">
                                <div className="flex items-center gap-2"><LayoutTemplate size={12}/> View Mode</div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <button 
                                    onClick={() => setViewMode('standard')}
                                    className={`text-[10px] uppercase font-bold py-2 rounded border transition-all ${viewMode === 'standard' ? 'bg-accent text-black border-accent' : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/30'}`}
                                >
                                    Standard
                                </button>
                                <button 
                                    onClick={() => setViewMode('minimal')}
                                    className={`text-[10px] uppercase font-bold py-2 rounded border transition-all ${viewMode === 'minimal' ? 'bg-accent text-black border-accent' : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/30'}`}
                                >
                                    Minimal
                                </button>
                            </div>
                        </div>

                        <div className="w-full h-[1px] bg-white/10"></div>

                        {/* THEME PICKER */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs text-gray-400">
                                <div className="flex items-center gap-2"><Palette size={12}/> Color Palette</div>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {THEMES.map(theme => (
                                    <button 
                                        key={theme.id}
                                        onClick={() => setThemeId(theme.id)}
                                        className={`relative h-10 rounded-lg border transition-all overflow-hidden group ${currentTheme.id === theme.id ? 'border-white ring-2 ring-accent/50' : 'border-white/10 hover:border-white/50'}`}
                                        title={theme.name}
                                    >
                                        <div className="absolute inset-0 flex">
                                            <div className="w-1/2 h-full" style={{ backgroundColor: theme.colors.bg }}></div>
                                            <div className="w-1/2 h-full" style={{ backgroundColor: theme.colors.accent }}></div>
                                        </div>
                                        {currentTheme.id === theme.id && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                                <div className="w-2 h-2 bg-white rounded-full shadow-lg"></div>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="w-full h-[1px] bg-white/10"></div>

                        <button 
                            onClick={() => {
                                updateRobotPreferences({ presentationMode: !robotPreferences.presentationMode });
                                setShowMenu(false);
                            }}
                            className={`w-full p-3 flex items-center justify-between rounded transition-colors text-xs font-bold tracking-wider border ${robotPreferences.presentationMode ? 'bg-red-500 text-black border-red-500 hover:bg-red-400' : 'bg-accent/10 text-accent border-accent/50 hover:bg-accent hover:text-black'}`}
                        >
                            <div className="flex items-center gap-2">
                                {robotPreferences.presentationMode ? <StopCircle size={14} /> : <Play size={14} />}
                                <span>{robotPreferences.presentationMode ? 'STOP TOUR' : 'START TOUR'}</span>
                            </div>
                        </button>

                        <button 
                            onClick={() => {
                                toggleRobotHidden();
                                setShowMenu(false);
                            }}
                            className="w-full p-2 flex items-center justify-between hover:bg-white/5 rounded transition-colors text-xs text-red-400 font-bold"
                        >
                            <div className="flex items-center gap-2">
                                <EyeOff size={12} /> <span>Hide Assistant</span>
                            </div>
                        </button>

                        <div className="w-full h-[1px] bg-white/10"></div>

                        {/* OTHER SETTINGS */}
                        <div className="space-y-1">
                            <div className="p-2 hover:bg-white/5 rounded transition-colors group">
                                <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                                    <div className="flex items-center gap-2">
                                        <Type size={12} /> <span>Text Size</span>
                                    </div>
                                    <span className="text-white">{robotPreferences.textSize}px</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="10" 
                                    max="20" 
                                    value={robotPreferences.textSize}
                                    onChange={(e) => updateRobotPreferences({ textSize: parseInt(e.target.value) })}
                                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-accent"
                                />
                            </div>

                            <button 
                                onClick={() => updateRobotPreferences({ interactionMode: robotPreferences.interactionMode === 'hover' ? 'click' : 'hover' })}
                                className="w-full p-2 flex items-center justify-between hover:bg-white/5 rounded transition-colors text-xs text-gray-300"
                            >
                                <div className="flex items-center gap-2">
                                    <MousePointer size={12} /> <span>Trigger Mode</span>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${robotPreferences.interactionMode === 'hover' ? 'bg-accent text-black' : 'bg-white/10'}`}>
                                    {robotPreferences.interactionMode.toUpperCase()}
                                </span>
                            </button>

                            <button 
                                onClick={() => updateRobotPreferences({ followMode: robotPreferences.followMode === 'follow' ? 'fixed_right' : 'follow' })}
                                className="w-full p-2 flex items-center justify-between hover:bg-white/5 rounded transition-colors text-xs text-gray-300"
                            >
                                <div className="flex items-center gap-2">
                                    <Move size={12} /> <span>Movement</span>
                                </div>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${robotPreferences.followMode === 'follow' ? 'bg-green-500 text-black' : 'bg-white/10'}`}>
                                    {robotPreferences.followMode === 'follow' ? 'FOLLOW' : 'FIXED'}
                                </span>
                            </button>
                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  );
}

export default GlobalRobot;
