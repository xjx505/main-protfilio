
import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import Section from './ui/Section';
import { EXPERIENCES, EDUCATION } from '../constants';
import { Briefcase, GraduationCap, X, Minus, Maximize2, Minimize2, Database, ChevronRight, HardDrive, Lock, Unlock, ArrowRight, MousePointer2, Circle } from 'lucide-react';
import SpotlightCard from './ui/SpotlightCard';
import TiltCard from './ui/TiltCard';
import Suckable from './ui/Suckable';
import { useGuidance } from '../contexts/GuidanceContext';

// --- DATA PREPARATION ---
const ALL_ITEMS = [
  ...EXPERIENCES.map(e => ({ ...e, type: 'experience' })),
  ...EDUCATION.map(e => ({ ...e, type: 'education' }))
].sort((a, b) => {
  const yearA = parseInt(a.timeframe.match(/\d{4}/)?.[0] || "0");
  const yearB = parseInt(b.timeframe.match(/\d{4}/)?.[0] || "0");
  return yearB - yearA;
});

// --- SUB-COMPONENTS ---

interface TimelineNodeProps {
  item: any;
  isLeft: boolean;
  index: number;
}

const TimelineNode: React.FC<TimelineNodeProps> = ({ item, isLeft, index }) => {
  const isExperience = item.type === 'experience';
  const { currentTheme } = useTheme();
  const isWindows = currentTheme.id === 'windows-os';
  
  return (
    <div className={`relative flex md:grid md:grid-cols-2 w-full items-center ${isLeft ? 'md:text-right' : 'md:text-left text-left'}`}>
      
      {/* 1. ARTISTIC "STOP" */}
      <div className="absolute left-[24px] md:left-[50%] top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 flex items-center justify-center pointer-events-none">
         <motion.div 
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="relative w-12 h-12 flex items-center justify-center"
         >
             {!isWindows && <div className="absolute inset-0 border border-current text-white/20 rounded-full border-dashed animate-[spin_10s_linear_infinite]"></div>}
             <div className={`w-8 h-8 flex items-center justify-center ${isWindows ? 'bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-[#808080] border-r-[#808080]' : 'bg-card border border-accent/50 rotate-45 shadow-[0_0_15px_rgba(var(--color-accent-rgb)/0.2)]'}`}>
                <div className={`w-2 h-2 ${isWindows ? 'bg-[#000080]' : 'rounded-full bg-accent animate-pulse shadow-[0_0_10px_currentColor]'}`}></div>
             </div>
             {!isWindows && (
                 <>
                     <div className="absolute -top-1 -bottom-1 w-[1px] bg-white/30 left-1/2 -translate-x-1/2"></div>
                     <div className="absolute -left-1 -right-1 h-[1px] bg-white/30 top-1/2 -translate-y-1/2"></div>
                 </>
             )}
         </motion.div>
      </div>

      {/* 2. HORIZONTAL CONNECTOR */}
      <motion.div 
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{ transformOrigin: isLeft ? "right" : "left" }}
        className={`hidden md:flex absolute top-1/2 -translate-y-1/2 h-[10px] items-center z-20 w-[100px]
            ${isLeft ? 'right-[50%] mr-6 flex-row-reverse' : 'left-[50%] ml-6 flex-row'}
        `}
      >
        <div className={`flex-1 h-[2px] ${isWindows ? 'bg-black' : 'bg-gradient-to-r from-accent/80 via-accent/40 to-transparent'}`}></div>
        <div className="relative flex-shrink-0 w-2 h-2 flex items-center justify-center">
            <div className={`w-2 h-2 z-10 border border-black ${isWindows ? 'bg-[#000080]' : 'bg-accent rotate-45 shadow-[0_0_8px_currentColor]'}`}></div>
            {!isWindows && <div className="absolute inset-0 bg-accent/50 blur-[4px] animate-pulse"></div>}
        </div>
      </motion.div>

      <div className="w-20 md:hidden flex-shrink-0"></div>

      {/* 3. THE DATA CARD */}
      <div className={`${isLeft ? 'md:col-start-1 md:pr-16' : 'md:col-start-2 md:pl-16'} w-full`}>
         <motion.div
            initial={{ opacity: 0, x: isLeft ? -30 : 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "circOut" }}
            data-guidance-target={`timeline-item-${index}`}
         >
            <TiltCard className="w-full">
                <SpotlightCard 
                    className={`
                        bg-card/90 backdrop-blur-xl border p-0 relative overflow-hidden group border-accent/20
                    `}
                    spotlightColor="var(--color-accent)"
                >
                    <div className="flex items-center justify-between px-6 py-2 border-b border-white/5 bg-white/5 relative z-20">
                        <div className="flex items-center gap-3">
                             {/* Both Experience and Education now use Accent Color */}
                             <div className={`w-6 h-6 flex items-center justify-center border border-accent text-accent bg-dark`}>
                                {isExperience ? <Briefcase size={12} /> : <GraduationCap size={12} />}
                             </div>
                             <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                                {isExperience ? 'EXP_LOG' : 'EDU_LOG'}
                             </span>
                        </div>
                    </div>

                    <div className="p-8 relative z-10">
                        <div className={`flex flex-col gap-2 mb-6 ${isLeft ? 'md:items-end' : 'md:items-start'}`}>
                             <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 text-[10px] font-bold font-mono uppercase tracking-widest rounded-full border border-accent text-accent bg-accent/10`}>
                                    {item.timeframe}
                                </span>
                             </div>
                             <h4 className="text-3xl md:text-4xl font-display font-bold text-white leading-none tracking-tight mt-2">
                                 {item.title}
                             </h4>
                             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 font-mono mt-1">
                                 <div className="w-1.5 h-1.5 bg-gray-500 rounded-sm"></div>
                                 {item.meta}
                             </div>
                        </div>
                        <div className={`relative ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                            <p className="text-gray-300 text-sm leading-relaxed font-light relative z-10">
                                {item.description}
                            </p>
                        </div>
                    </div>
                </SpotlightCard>
            </TiltCard>
         </motion.div>
      </div>
    </div>
  );
};

// --- MINIMAL INTERACTIVE TIMELINE ---
const InteractiveTimeline: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [isAutoScrollEnabled, setIsAutoScrollEnabled] = useState(true);
    const { currentTheme } = useTheme();
    const isWindows = currentTheme.id === 'windows-os';

    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        let animationFrameId: number;
        let mouseX = 0;
        let containerRect = { left: 0, width: 0, height: 0, top: 0 };

        const updateRect = () => {
            if (container) {
                const rect = container.getBoundingClientRect();
                containerRect = { 
                    left: rect.left, 
                    width: rect.width, 
                    height: rect.height,
                    top: rect.top 
                };
            }
        };
        
        updateRect();
        window.addEventListener('resize', updateRect);

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX - containerRect.left;
            
            // Disable auto-scroll if mouse is in the bottom 20px (scrollbar area)
            const mouseY = e.clientY - containerRect.top;
            const isOverScrollbar = mouseY > containerRect.height - 25; // 25px buffer
            
            if (isOverScrollbar) {
                setIsAutoScrollEnabled(false);
            } else {
                setIsAutoScrollEnabled(true);
            }
        };

        const loop = () => {
            if (container && isAutoScrollEnabled) {
                const zoneSize = 150; // pixels from edge
                const maxSpeed = 5;

                if (mouseX < zoneSize && mouseX > 0) {
                    // Scroll Left
                    const speed = (1 - mouseX / zoneSize) * maxSpeed;
                    container.scrollLeft -= speed;
                } else if (mouseX > containerRect.width - zoneSize && mouseX < containerRect.width) {
                    // Scroll Right
                    const speed = (1 - (containerRect.width - mouseX) / zoneSize) * maxSpeed;
                    container.scrollLeft += speed;
                }
            }
            animationFrameId = requestAnimationFrame(loop);
        };

        container.addEventListener('mousemove', handleMouseMove);
        // We start the loop but gate it with isAutoScrollEnabled
        loop();

        return () => {
            window.removeEventListener('resize', updateRect);
            container.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isAutoScrollEnabled]);

    return (
        <div 
            ref={scrollRef}
            className="w-full relative pointer-events-auto overflow-x-auto pb-12 pt-12 scrollbar-thin scrollbar-thumb-accent/20 scrollbar-track-transparent select-none cursor-grab active:cursor-grabbing"
            onMouseLeave={() => setIsAutoScrollEnabled(false)}
        >
            {/* Horizontal Axis Line - Color Boost */}
            <div className="absolute left-0 min-w-max w-full top-[38px] h-[2px] bg-gradient-to-r from-transparent via-accent/50 to-transparent z-0 opacity-70"></div>
            
            <div className="flex px-6 md:px-12 min-w-max gap-4 md:gap-12 items-start pt-12">
                {ALL_ITEMS.map((item, index) => {
                    const isExperience = item.type === 'experience';
                    const isHovered = hoveredIndex === index;
                    
                    return (
                        <motion.div 
                            key={index} 
                            // Reduced width for mobile: 180px vs 200px
                            className="relative flex flex-col items-center w-[180px] md:w-[280px] shrink-0 group perspective-1000"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "100px" }}
                            transition={{ delay: index * 0.05 }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            {/* Connector Node on Axis - Fixed Alignment */}
                            <div className={`absolute -top-[30px] left-1/2 -translate-x-1/2 w-4 h-4 transition-all duration-300 z-20 ${isWindows ? 'rounded-none border-2 border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0]' : 'rounded-full border-2'} ${isHovered && !isWindows ? 'bg-accent border-accent shadow-[0_0_20px_currentColor]' : ''} ${!isHovered && !isWindows ? 'bg-dark border-white/30' : ''}`}>
                                {isHovered && !isWindows && <div className="absolute inset-0 bg-accent animate-ping rounded-full opacity-50"></div>}
                                {isHovered && isWindows && <div className="absolute inset-0 bg-[#000080] m-[2px]"></div>}
                            </div>

                            {/* Vertical Line Connecting Axis to Card - Visible Connector */}
                            <div className={`absolute -top-[30px] left-1/2 w-[2px] h-[30px] -translate-x-1/2 transition-colors duration-300 ${isHovered ? 'bg-accent' : 'bg-white/10'}`}></div>

                            {/* Card */}
                            <motion.div 
                                className={`
                                    w-full bg-card border rounded-xl relative overflow-hidden transition-all duration-500 ease-out group-hover:border-accent/50
                                    ${isHovered ? 'shadow-[0_10px_40px_rgba(var(--color-accent-rgb)/0.15)] border-accent/60' : 'border-white/10'}
                                `}
                                animate={{
                                    scale: isHovered ? 1.05 : 1,
                                    y: isHovered ? -10 : 0
                                }}
                            >
                                {/* Top Color Bar */}
                                <div className={`h-1 w-full transition-colors duration-300 ${isHovered ? 'bg-accent' : 'bg-white/10'}`}></div>

                                <div className="p-4 relative z-10">
                                    {/* Header - Always Visible */}
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-[9px] md:text-xs font-mono font-bold tracking-widest transition-colors ${isHovered ? 'text-accent' : 'text-gray-500'}`}>
                                            {item.timeframe}
                                        </span>
                                        {/* Unified Icon Color on Hover */}
                                        <div className={isHovered ? "text-accent" : "text-gray-600"}>
                                            {isExperience ? <Briefcase size={12} /> : <GraduationCap size={12} />}
                                        </div>
                                    </div>
                                    
                                    <h4 className={`text-xs md:text-lg font-bold leading-tight mb-1 transition-colors ${isHovered ? 'text-white' : 'text-gray-300'}`}>
                                        {item.title}
                                    </h4>
                                    
                                    <div className="text-[8px] md:text-xs text-gray-500 font-mono uppercase">
                                        {item.meta}
                                    </div>

                                    {/* Description - Revealed on Hover */}
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                        animate={{ 
                                            height: isHovered ? 'auto' : 0, 
                                            opacity: isHovered ? 1 : 0,
                                            marginTop: isHovered ? 12 : 0 
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <div className={`h-[1px] w-full mb-3 transition-colors ${isHovered ? 'bg-accent/30' : 'bg-white/10'}`}></div>
                                        <p className="text-gray-300 text-[8px] md:text-xs leading-relaxed">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                </div>

                                {/* Hover Scanline Effect */}
                                <div className={`absolute inset-0 bg-accent/5 pointer-events-none transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

const JourneyContent: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="flex-1 relative overflow-hidden bg-dark">
        <div 
            ref={scrollContainerRef}
            className="absolute inset-0 overflow-y-auto scrollbar-thin scrollbar-track-black scrollbar-thumb-white/10 hover:scrollbar-thumb-accent/50 z-10"
        >
            <div className="relative min-h-full py-20 px-4 md:px-0 max-w-7xl mx-auto">
                <div className="absolute left-[24px] md:left-[50%] top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 z-0"></div>
                <motion.div 
                    style={{ height: lineHeight, transformOrigin: "top" }}
                    className="absolute left-[24px] md:left-[50%] top-0 w-[4px] bg-accent -translate-x-1/2 z-10 shadow-[0_0_15px_currentColor]"
                >
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-accent/20 blur-2xl rounded-full z-10 opacity-50"></div>
                </motion.div>

                <div className="space-y-32 md:space-y-48 relative z-20 pb-32 pt-12">
                    {ALL_ITEMS.map((item, index) => {
                        const isLeft = index % 2 === 0;
                        return <TimelineNode key={`${item.title}-${index}`} item={item} isLeft={isLeft} index={index} />;
                    })}
                </div>
            </div>
        </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

import { useTheme } from '../contexts/ThemeContext';

const Journey: React.FC = () => {
  const { viewMode } = useGuidance();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptProgress, setDecryptProgress] = useState(0);
  const { currentTheme } = useTheme();
  const isWindows = currentTheme.id === 'windows-os';

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isExpanded]);

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(false);
    setIsMaximized(false);
    setIsMinimized(false);
    setIsDecrypting(false);
    setDecryptProgress(0);
  };

  const handleMinimize = (e: React.MouseEvent) => { e.stopPropagation(); setIsMinimized(!isMinimized); };
  const handleMaximize = (e: React.MouseEvent) => { e.stopPropagation(); setIsMaximized(!isMaximized); setIsMinimized(false); };

  const handleInitialize = () => {
    if (isDecrypting || isExpanded) return;
    setIsDecrypting(true);
    setDecryptProgress(0);
    const duration = 1200; 
    const startTime = Date.now();
    const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        setDecryptProgress(progress);
        if (progress < 100) {
            requestAnimationFrame(animate);
        } else {
            setTimeout(() => { setIsExpanded(true); }, 200);
        }
    };
    requestAnimationFrame(animate);
  };

  return (
    <Section id="journey" className="py-20 md:py-24">
      <div className="text-center mb-12 relative">
        <Suckable>
          <div className="flex flex-col items-center justify-center gap-2 mb-4">
             <div className="flex items-center gap-2 opacity-50">
                <span className="w-1 h-1 bg-accent rounded-full"></span>
                <span className="w-1 h-1 bg-accent rounded-full"></span>
                <span className="w-1 h-1 bg-accent rounded-full"></span>
             </div>
             <h2 className="text-accent text-xs md:text-sm font-mono font-bold uppercase tracking-[0.4em]">
                {viewMode === 'minimal' ? 'Experience Log' : 'Encrypted Archives'}
             </h2>
          </div>
        </Suckable>
        <Suckable>
          <h3 className="text-3xl md:text-7xl font-display font-bold text-white tracking-tighter leading-[0.85]">
            SYSTEM <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-500 to-gray-200">TIMELINE</span>
          </h3>
        </Suckable>
      </div>

      {viewMode === 'minimal' ? (
          <InteractiveTimeline />
      ) : (
          <>
            <AnimatePresence mode="wait">
                {!isExpanded && (
                <Suckable key="trigger">
                    <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    whileHover={!isDecrypting ? { scale: 1.02 } : {}}
                    onClick={handleInitialize}
                    className={`group cursor-pointer relative max-w-2xl mx-auto ${isDecrypting ? 'cursor-wait' : ''}`}
                    data-guidance-target="journey-init"
                    >
                    <TiltCard className="w-full">
                        <div className={`
                            bg-card border p-1 relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-colors duration-500
                            ${isDecrypting ? 'border-accent' : 'border-white/10 group-hover:border-accent/50'}
                        `}>
                        <div className="bg-black/80 backdrop-blur-sm p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 relative z-10">
                            <div className="flex items-center gap-4 md:gap-6">
                                <div className={`
                                    w-16 h-16 md:w-20 md:h-20 bg-black border flex items-center justify-center relative overflow-hidden transition-all duration-300
                                    ${isDecrypting ? 'border-accent shadow-[0_0_30px_rgba(var(--color-accent-rgb)/0.4)]' : 'border-white/10 group-hover:shadow-[0_0_20px_rgba(var(--color-accent-rgb)/0.2)]'}
                                `}>
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(var(--color-accent-rgb)/0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shine_3s_linear_infinite]"></div>
                                    {isDecrypting ? (
                                        <Lock size={24} className={`md:w-8 md:h-8 text-accent transition-all duration-300 ${decryptProgress > 99 ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`} />
                                    ) : (
                                        <Database size={24} className="md:w-8 md:h-8 text-gray-500 group-hover:text-accent transition-colors" />
                                    )}
                                    <Unlock size={24} className={`md:w-8 md:h-8 absolute text-green-400 transition-all duration-300 ${isDecrypting && decryptProgress > 99 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
                                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30"></div>
                                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30"></div>
                                </div>
                                <div className="text-left">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`w-2 h-2 rounded-full animate-pulse ${isDecrypting ? 'bg-accent' : 'bg-green-500'}`}></span>
                                        <span className="text-[9px] md:text-[10px] font-mono text-gray-400 tracking-widest uppercase">
                                            {isDecrypting ? 'DECRYPTION_IN_PROGRESS' : 'Database: Online'}
                                        </span>
                                    </div>
                                    <h4 className="text-xl md:text-3xl font-bold text-white font-display tracking-tight group-hover:text-accent transition-colors">
                                        {isDecrypting ? 'DECRYPTING...' : 'ACCESS LOGS'}
                                    </h4>
                                    <p className="text-[10px] md:text-xs text-gray-400 font-mono mt-1">
                                        {isDecrypting ? (
                                            <span className="text-accent">{Math.floor(decryptProgress)}% COMPLETE</span>
                                        ) : (
                                            <span>/{ALL_ITEMS.length} entries found. <span className="text-accent/70">Click to decrypt.</span></span>
                                        )}
                                    </p>
                                </div>
                            </div>
                            <div className="relative w-full md:w-auto min-w-[140px]">
                                {isDecrypting ? (
                                    <div className={`w-full md:w-32 h-8 relative ${isWindows ? 'bg-[#c0c0c0] border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white p-0.5' : 'bg-white/5 border border-white/10 rounded overflow-hidden'}`}>
                                        <div 
                                            className={`h-full transition-all duration-75 ease-linear ${isWindows ? 'bg-[#000080]' : 'bg-accent/80 shadow-[0_0_15px_rgba(var(--color-accent-rgb)/0.5)]'}`}
                                            style={{ width: `${decryptProgress}%` }}
                                        ></div>
                                        {!isWindows && <div className="absolute top-0 bottom-0 w-[2px] bg-white mix-blend-overlay" style={{ left: `${decryptProgress}%` }}></div>}
                                    </div>
                                ) : (
                                    <div className={`px-8 py-3 font-mono text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${isWindows ? 'bg-[#c0c0c0] text-black border-2 border-t-white border-l-white border-b-[#808080] border-r-[#808080] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white' : 'bg-white/5 border border-white/10 text-white group-hover:bg-accent group-hover:text-black'}`}>
                                        INITIALIZE <ChevronRight size={14} />
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(var(--color-accent)_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        </div>
                    </TiltCard>
                    </motion.div>
                </Suckable>
                )}
            </AnimatePresence>

            {mounted && typeof document !== 'undefined' && createPortal(
                <AnimatePresence>
                {isExpanded && (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-6 overflow-hidden">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/95 backdrop-blur-xl" 
                        onClick={handleClose}
                    >
                        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
                    </motion.div>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 50 }}
                        animate={{ 
                            scale: 1, 
                            opacity: 1, 
                            y: 0,
                            width: isMaximized ? '100vw' : '100%',
                            height: isMaximized ? '100vh' : isMinimized ? 'auto' : '90vh',
                            borderRadius: isMaximized ? 0 : '4px'
                        }}
                        exit={{ scale: 0.9, opacity: 0, y: 50, filter: "blur(20px)" }}
                        transition={{ type: "spring", stiffness: 200, damping: 25 }}
                        className={`
                            relative max-w-[1400px] bg-dark border border-white/10 shadow-[0_0_100px_rgba(0,0,0,1)] 
                            flex flex-col overflow-hidden z-10 transition-all duration-300
                            ${isMaximized ? 'm-0 rounded-none' : 'rounded-lg'}
                        `}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div 
                            className="flex-none flex justify-between items-center px-4 py-3 bg-card border-b border-white/10 select-none z-50"
                            onDoubleClick={handleMaximize}
                        >
                        <div className="flex items-center gap-2 group">
                            <button onClick={handleClose} data-guidance-target="journey-close-btn" className="w-3 h-3 rounded-full bg-[#FF5F56] flex items-center justify-center text-black/50 hover:text-black/80 transition-colors"><X size={8} className="opacity-0 group-hover:opacity-100" /></button>
                            <button onClick={handleMinimize} className="w-3 h-3 rounded-full bg-[#FFBD2E] flex items-center justify-center text-black/50 hover:text-black/80 transition-colors"><Minus size={8} className="opacity-0 group-hover:opacity-100" /></button>
                            <button onClick={handleMaximize} className="w-3 h-3 rounded-full bg-[#27C93F] flex items-center justify-center text-black/50 hover:text-black/80 transition-colors">{isMaximized ? <Minimize2 size={6} className="opacity-0 group-hover:opacity-100" /> : <Maximize2 size={6} className="opacity-0 group-hover:opacity-100" />}</button>
                        </div>
                        <div className="text-[9px] md:text-[10px] font-mono text-gray-500 tracking-[0.2em] uppercase flex items-center gap-2">
                            <HardDrive size={10} className="text-accent" />
                            <span className="hidden md:inline">root</span>
                            <span className="text-gray-600 hidden md:inline">/</span>
                            <span className="text-white">user_history</span>
                            <span className="text-gray-600">/</span>
                            <span className="text-accent animate-pulse">chronology.log</span>
                        </div>
                        <div className="w-10 text-[9px] md:text-[10px] text-gray-500 font-mono text-right">v2.0</div> 
                        </div>
                        {!isMinimized && <JourneyContent />}
                    </motion.div>
                    </div>
                )}
                </AnimatePresence>,
                document.body
            )}
          </>
      )}
    </Section>
  );
};

export default Journey;
