
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Variants, useMotionValue, useSpring } from 'framer-motion';
import Section from './ui/Section';
import Suckable from './ui/Suckable';
import MetaBalls from './ui/MetaBalls';
import { 
  Terminal, Cpu, Wrench, Search, 
  Code2, Binary, Layout, 
  Bot, Wifi, Zap, 
  Send, Activity, 
  FileText, Users, 
  ArrowLeft,
  Laptop
} from 'lucide-react';
import { useGuidance } from '../contexts/GuidanceContext';
import { useTheme } from '../contexts/ThemeContext';

// --- DATA ---
interface Skill {
  id: string;
  name: string;
  level: number;
  icon: React.ReactNode;
  desc: string;
}

interface Category {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  skills: Skill[];
}

const TREE_DATA: Category[] = [
  {
    id: "dev",
    label: "Programming",
    icon: <Terminal size={28} />,
    description: "Code I Write",
    skills: [
      { 
        id: "python", 
        name: "Python", 
        level: 37, 
        icon: <Code2 size={24} />, 
        desc: "AI 'Brain' logic for Jetson Nano & YOLO object detection." 
      },
      { 
        id: "cpp", 
        name: "C++", 
        level: 11, 
        icon: <Binary size={24} />, 
        desc: "Bare-metal control for Arduino & ESP32 movement logic." 
      },
      { 
        id: "web", 
        name: "Web Dev", 
        level: 82, 
        icon: <Layout size={24} />, 
        desc: "React, Tailwind, & Framer Motion architecture." 
      },
      { 
        id: "linux", 
        name: "Linux/Hack", 
        level: 64, 
        icon: <Terminal size={24} />, 
        desc: "Automation, CTF competitions (WHT25), & Wireless Security." 
      }
    ]
  },
  {
    id: "hardware",
    label: "Hardware",
    icon: <Cpu size={28} />,
    description: "Things I Build",
    skills: [
      { 
        id: "robotics", 
        name: "Robotics", 
        level: 21, 
        icon: <Bot size={24} />, 
        desc: "Sight-reactive robots & autonomous rovers built from e-waste." 
      },
      { 
        id: "iot", 
        name: "IoT", 
        level: 72, 
        icon: <Wifi size={24} />, 
        desc: "Internet of Things. Custom tools, ESP32/Pi controllers, & signal projects." 
      },
      { 
        id: "assembly", 
        name: "Assembly", 
        level: 6, 
        icon: <Laptop size={24} />, 
        desc: "Low level architecture and hardware reconstruction." 
      }
    ]
  },
  {
    id: "art",
    label: "Artistry",
    icon: <Wrench size={28} />,
    description: "What I Create",
    skills: [
      { 
        id: "origami", 
        name: "Origami", 
        level: 81, 
        icon: <Send size={24} className="rotate-45" />, 
        desc: "Complex geometry from single sheets. No cuts." 
      },
      { 
        id: "assemblage", 
        name: "Assemblage", 
        level: 69, 
        icon: <Activity size={24} />, 
        desc: "Turning garbage & e-waste into kinetic art sculptures." 
      }
    ]
  },
  {
    id: "research",
    label: "Research",
    icon: <Search size={28} />,
    description: "How I Think",
    skills: [
      { 
        id: "publication", 
        name: "Author", 
        level: 32, 
        icon: <FileText size={24} />, 
        desc: "28-page paper at QRDI InnoLight on AV infrastructure." 
      },
      { 
        id: "leadership", 
        name: "Lead", 
        level: 73, 
        icon: <Users size={24} />, 
        desc: "Head of School Science Research Team." 
      }
    ]
  }
];

// --- CONSTANTS ---
// UPDATED: Larger spacing for mobile touch targets
const LAYOUT = {
  mobile: {
    orbitR: 95,  
    bubbleSize: 60, 
    coreSize: 80   
  },
  desktop: {
    orbitR: 220,  
    bubbleSize: 150, 
    coreSize: 190   
  }
};

// --- BUBBLE COMPONENT (STANDARD MODE) ---
const BubbleNode = ({ 
  children, 
  x, 
  y, 
  size, 
  onClick, 
  delay = 0,
  isActive = false,
  guidanceId,
  constraintRef
}: { 
  children?: React.ReactNode, 
  x: number, 
  y: number, 
  size: number, 
  onClick?: () => void,
  delay?: number,
  isActive?: boolean,
  guidanceId?: string,
  constraintRef?: React.RefObject<HTMLDivElement>
}) => {
  const { currentTheme } = useTheme();
  const isWindows = currentTheme.id === 'windows-os';
  const startPos = useRef({ x: 0, y: 0 });
  const bubbleRef = useRef<HTMLDivElement>(null);
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 }; 
  const springX = useSpring(magX, springConfig);
  const springY = useSpring(magY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!bubbleRef.current) return;
    const rect = bubbleRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dist = { x: e.clientX - centerX, y: e.clientY - centerY };
    magX.set(dist.x * 0.4);
    magY.set(dist.y * 0.4);
  };

  const handleMouseLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  const wobbleVariants: Variants = {
    wobble: isWindows ? {
      borderRadius: ["0%", "0%", "0%"],
      transition: { duration: 0 }
    } : {
      borderRadius: [
        "60% 40% 30% 70% / 60% 30% 70% 40%",
        "30% 60% 70% 40% / 50% 60% 30% 60%",
        "60% 40% 30% 70% / 60% 30% 70% 40%"
      ],
      transition: {
        duration: 6 + Math.random() * 2, 
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 2
      }
    }
  };

  const driftVariants: Variants = {
    drift: isWindows ? {
      x: [0, 0], y: [0, 0], transition: { duration: 0 }
    } : {
      x: [0, 5, -5, 0],
      y: [0, -5, 5, 0],
      transition: {
        duration: 10 + Math.random() * 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 2
      }
    }
  };

  return (
    <motion.div
      className="absolute flex items-center justify-center cursor-grab active:cursor-grabbing z-50 pointer-events-auto"
      style={{
        width: size,
        height: size,
        left: '50%',
        top: '50%',
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
      initial={{ scale: 0, opacity: 0, x, y }}
      animate={{ scale: 1, opacity: 1, x, y }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ 
        default: { duration: 0.5, ease: "backOut" },
        scale: { duration: 0.3, delay },
        opacity: { duration: 0.3, delay }
      }}
      drag
      dragMomentum={false}
      data-guidance-target={guidanceId}
      onClick={(e) => {
          if (!e.isTrusted && onClick) onClick();
      }}
    >
      <motion.div
        className="w-full h-full flex items-center justify-center"
        variants={driftVariants}
        animate="drift"
      >
        <motion.div
           ref={bubbleRef}
           className={`w-full h-full flex flex-col items-center justify-center text-center p-2 leading-tight shadow-lg border backdrop-blur-md transition-colors duration-500
             ${isActive 
                ? 'bg-card border-accent text-accent' 
                : 'bg-card border-white/20 text-main hover:border-accent hover:text-accent'
             }
             ${isWindows ? 'pixel-foam-border' : ''}
           `}
           variants={wobbleVariants}
           animate="wobble"
           style={{
             x: springX, 
             y: springY, 
             boxShadow: isWindows ? 'none' : (isActive 
                ? '0 0 30px rgba(var(--color-accent-rgb), 0.3)' 
                : 'inset 0 0 20px rgba(255,255,255,0.05)')
           }}
           onMouseMove={handleMouseMove}
           onMouseLeave={handleMouseLeave}
           whileTap={{ scale: 0.95 }}
           onPointerDown={(e) => {
             startPos.current = { x: e.clientX, y: e.clientY };
           }}
           onPointerUp={(e) => {
             const dist = Math.hypot(e.clientX - startPos.current.x, e.clientY - startPos.current.y);
             if (dist < 5 && onClick) {
               onClick();
             }
           }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

// --- MINIMAL MODE: COMPACT CARD ---
const MinimalSkillCard: React.FC<{ skill: Skill }> = ({ skill }) => {
    return (
        <motion.div 
            className="group relative bg-card border border-white/10 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:border-accent/50"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Reduced padding to p-2 for mobile compactness */}
            <div className="p-2 flex flex-col relative z-10">
                <div className="flex items-center gap-2">
                    <div className="p-1 bg-white/5 rounded text-accent group-hover:bg-accent group-hover:text-black transition-colors duration-300">
                        {React.cloneElement(skill.icon as React.ReactElement<any>, { size: 14 })}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                            <h4 className="text-main font-bold text-[10px] tracking-wide truncate">{skill.name}</h4>
                            <span className="text-[8px] font-mono text-gray-500">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-0.5 mt-1 rounded-full overflow-hidden">
                            <motion.div 
                                className="h-full bg-accent"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

// --- MINIMAL MODE: INTERACTIVE GRID ---
const MinimalSkillGrid: React.FC = () => {
    return (
        <div className="w-full max-w-5xl mx-auto px-4 pointer-events-auto pb-12">
            {/* GRID-COLS-2 on mobile for 50% smaller visual footprint */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {TREE_DATA.map((cat, i) => (
                    <div key={cat.id} className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 mb-1 pb-1 border-b border-white/10 opacity-70">
                            {React.cloneElement(cat.icon as React.ReactElement<any>, { size: 12, className: "text-accent" })}
                            <h3 className="font-bold text-[9px] uppercase tracking-widest text-gray-500">{cat.label}</h3>
                        </div>
                        <div className="flex flex-col gap-2">
                            {cat.skills.map((skill) => (
                                <MinimalSkillCard key={skill.id} skill={skill} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- MAIN CONTROLLER ---

const SkillTree: React.FC = () => {
  const { viewMode } = useGuidance();
  const { currentTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const constraintRef = useRef<HTMLDivElement>(null);
  
  const activeData = TREE_DATA.find(c => c.id === activeCategory);
  
  const [isMobile, setIsMobile] = useState(false);
  const [containerSize, setContainerSize] = useState(800);
  const [resizeKey, setResizeKey] = useState(0);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const width = window.innerWidth;
        const mobile = width < 768;
        setIsMobile(mobile);
        
        // UPDATED: Larger container on mobile to prevent overcrowding
        const calculatedSize = mobile ? Math.min(width - 20, 340) : 800;
        setContainerSize(calculatedSize);
        
        setResizeKey(prev => prev + 1); 
      }, 200);
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  const dim = isMobile ? {
      ...LAYOUT.mobile,
      orbitR: Math.min(LAYOUT.mobile.orbitR, containerSize / 2.8) 
  } : LAYOUT.desktop;

  const getSlot = (index: number, total: number, radius: number) => {
    const step = 360 / total;
    const angleRad = (index * step - 90) * (Math.PI / 180);
    return {
      x: Math.cos(angleRad) * radius,
      y: Math.sin(angleRad) * radius
    };
  };

  const handleBack = () => {
    if (selectedSkill) setSelectedSkill(null);
    else setActiveCategory(null);
  };

  return (
    <Section id="skill-tree" className={`relative flex flex-col items-center justify-center pointer-events-none ${viewMode === 'minimal' ? 'py-12' : 'py-16 md:py-20 min-h-[450px] md:min-h-[1000px]'}`}>
      
      <div 
        className="mb-8 md:mb-12 text-center z-20 pointer-events-auto"
        data-guidance-target="skill-tree-title"
      >
        <h2 className="font-display text-2xl md:text-5xl 2xl:text-7xl font-bold text-main mb-2">
          SKILL <span className="text-accent">DROP</span>
        </h2>
        <p className="font-mono text-gray-500 text-[10px] md:text-xs tracking-[0.2em] uppercase">
          {viewMode === 'minimal' ? "Technical Competencies" : "Interactive Knowledge Graph"}
        </p>
      </div>

      {viewMode === 'minimal' ? (
          <MinimalSkillGrid />
      ) : (
          <div 
            key={resizeKey}
            ref={constraintRef}
            className="relative flex items-center justify-center pointer-events-auto"
            style={{
              width: containerSize,
              height: containerSize,
            }}
          >
            {/* METABALLS BACKGROUND - Z-0 */}
            <motion.div
              className={`absolute inset-0 z-0 overflow-hidden ${currentTheme.id === 'windows-os' ? 'bg-transparent' : 'bg-white/[0.02] border border-white/10'}`}
              style={{
                borderRadius: currentTheme.id === 'windows-os' ? "0%" : "60% 40% 30% 70% / 60% 30% 70% 40%" 
              }}
              animate={currentTheme.id === 'windows-os' ? {} : {
                borderRadius: [
                  "60% 40% 30% 70% / 60% 30% 70% 40%",
                  "30% 60% 70% 40% / 50% 60% 30% 60%",
                  "60% 40% 30% 70% / 60% 30% 70% 40%"
                ]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {currentTheme.id === 'windows-os' ? (
                 <div className="w-full h-full flex items-center justify-center opacity-20">
                    <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="#000080" />
                    </svg>
                 </div>
              ) : (
                <MetaBalls 
                  color={currentTheme.colors.accent}
                  cursorBallColor="#ffffff"
                  ballCount={isMobile ? 6 : 12}
                  animationSize={20}
                  enableMouseInteraction={true}
                  hoverSmoothness={0.08}
                />
              )}
            </motion.div>

            <AnimatePresence mode="wait">
              
              {/* VIEW A: ORBIT - MAIN CATEGORIES */}
              {!activeCategory && (
                <motion.div
                  key="orbit"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Suckable>
                    <BubbleNode x={0} y={0} size={dim.coreSize} isActive constraintRef={constraintRef}>
                      <span className="font-display font-bold text-sm md:text-2xl 2xl:text-3xl tracking-widest text-accent">CORE</span>
                    </BubbleNode>
                  </Suckable>

                  {TREE_DATA.map((cat, i) => {
                    const pos = getSlot(i, 4, dim.orbitR);
                    return (
                      <Suckable key={cat.id}>
                        <BubbleNode 
                          x={pos.x} 
                          y={pos.y} 
                          size={dim.bubbleSize} 
                          delay={i * 0.1}
                          onClick={() => setActiveCategory(cat.id)}
                          constraintRef={constraintRef}
                          guidanceId={`cat-${cat.id}`}
                        >
                          <div className="mb-1 scale-75 md:scale-100">{cat.icon}</div>
                          <span className="text-[8px] md:text-xs 2xl:text-sm font-bold uppercase tracking-wider">{cat.label}</span>
                        </BubbleNode>
                      </Suckable>
                    );
                  })}
                </motion.div>
              )}

              {/* VIEW B: CATEGORY FOCUS */}
              {activeCategory && activeData && !selectedSkill && (
                <motion.div
                  key="category"
                  className="absolute inset-0 z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <button 
                    onClick={handleBack}
                    data-guidance-target="skill-back-btn" 
                    className="absolute top-[0%] left-0 md:top-[10%] md:left-[5%] z-50 text-main/50 hover:text-main flex items-center gap-1 text-[10px] md:text-xs 2xl:text-sm font-bold uppercase tracking-widest bg-card/40 p-2 rounded-full backdrop-blur-md transition-colors border border-white/10 pointer-events-auto"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>

                  <Suckable>
                    <BubbleNode 
                      x={0} 
                      y={0} 
                      size={dim.coreSize} 
                      isActive 
                      constraintRef={constraintRef}
                      onClick={handleBack}
                    >
                      <div className="scale-90 md:scale-125 mb-1 md:mb-2 text-accent">{activeData.icon}</div>
                      <span className="text-[10px] md:text-sm 2xl:text-base font-bold uppercase tracking-widest text-accent">{activeData.label}</span>
                    </BubbleNode>
                  </Suckable>

                  {activeData.skills.map((skill, i) => {
                    const pos = getSlot(i, 4, dim.orbitR * 0.9); // tighter orbit on mobile
                    
                    return (
                      <Suckable key={skill.id}>
                        <BubbleNode 
                          x={pos.x} 
                          y={pos.y} 
                          size={dim.bubbleSize} 
                          delay={0.2 + i * 0.1}
                          onClick={() => setSelectedSkill(skill)}
                          constraintRef={constraintRef}
                          guidanceId={`skill-${skill.id}`}
                        >
                          <div className="scale-75 md:scale-90 mb-1">{skill.icon}</div>
                          <span className="text-[8px] md:text-[9px] 2xl:text-xs font-bold uppercase leading-none">{skill.name}</span>
                          <div className="w-6 md:w-8 h-1 bg-white/20 mt-1 rounded-full overflow-hidden border border-white/20">
                            <div className="h-full bg-accent" style={{ width: `${skill.level}%` }} />
                          </div>
                        </BubbleNode>
                      </Suckable>
                    );
                  })}
                </motion.div>
              )}

              {/* VIEW C: SKILL DETAILS */}
              {selectedSkill && (
                <motion.div
                  key="skill"
                  className="absolute inset-0 flex items-center justify-center p-4 md:p-16 z-20 pointer-events-none"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <button 
                    onClick={handleBack}
                    data-guidance-target="skill-back-btn" 
                    className="absolute top-[0%] left-0 md:top-[10%] md:left-[5%] z-50 text-main/70 hover:text-main flex items-center gap-1 text-xs font-bold uppercase tracking-widest bg-card/40 p-2 rounded-full backdrop-blur-md transition-colors border border-white/10 pointer-events-auto"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>

                  <div className="text-center flex flex-col items-center pointer-events-auto max-w-[95%] md:max-w-[90%]">
                    <Suckable>
                      <motion.div 
                        layoutId={`icon-${selectedSkill.id}`}
                        className="w-12 h-12 md:w-24 md:h-24 bg-card border border-accent rounded-full flex items-center justify-center text-accent mb-4 md:mb-6 shadow-[0_0_30px_rgba(var(--color-accent-rgb),0.3)]"
                      >
                        {selectedSkill.icon}
                      </motion.div>
                    </Suckable>
                    
                    <h3 className="text-xl md:text-3xl 2xl:text-5xl font-display font-bold text-main mb-2 shadow-black drop-shadow-md">{selectedSkill.name}</h3>
                    
                    <div className="flex items-center gap-2 mb-4 md:mb-6 font-mono text-[10px] md:text-xs 2xl:text-sm text-accent bg-black/60 px-3 py-1 rounded-full border border-white/10">
                      <span>MASTERY:</span>
                      <div className="w-12 md:w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedSkill.level}%` }}
                            transition={{ duration: 1 }}
                            className="h-full bg-accent"
                          />
                      </div>
                      <span>{selectedSkill.level}%</span>
                    </div>

                    <div className="bg-card/80 backdrop-blur-xl p-4 md:p-6 rounded-2xl border border-white/10 max-w-md shadow-2xl">
                        <p className="text-main/80 text-xs md:text-base 2xl:text-lg leading-relaxed">
                        {selectedSkill.desc}
                        </p>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
      )}

      {/* UPGRADE NOTE - Applies to both views */}
      <div className="mt-8 text-center pointer-events-auto relative z-20 px-4">
          <p className="text-gray-500 font-mono text-[9px] md:text-xs uppercase tracking-wider bg-card/50 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/5 inline-block backdrop-blur-sm">
              Note: I am continuously upgrading these skills. Work in progress.
          </p>
      </div>

    </Section>
  );
};

export default SkillTree;
