
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useGuidance } from '../contexts/GuidanceContext';
import { useTheme } from '../contexts/ThemeContext';
import { THEMES } from '../constants/themes';
import { Bot, X, Zap, Box, ChevronRight } from 'lucide-react';

// Hook to detect mobile for sizing only
const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(() => {
        if (typeof window !== 'undefined') return window.innerWidth < 768;
        return false;
    });

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);
    
    return isMobile;
};

// --- CSS STYLES FOR GPU ANIMATIONS ---
// We inject these styles to run animations on the Compositor thread (Zero JS overhead)
const cssStyles = `
  @keyframes spin-tesseract {
    0% { transform: rotateX(0deg) rotateY(0deg); }
    100% { transform: rotateX(360deg) rotateY(360deg); }
  }
  @keyframes spin-gear-cw {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes spin-gear-ccw {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(-360deg); }
  }
  @keyframes float-particle {
    0% { transform: translateY(0); opacity: 0; }
    10% { opacity: 0.5; }
    100% { transform: translateY(-100px); opacity: 0; }
  }
  @keyframes pulse-glow {
    0%, 100% { opacity: 0.5; transform: scale(0.8); }
    50% { opacity: 0.9; transform: scale(1.2); }
  }
  @keyframes dash-draw {
    0% { stroke-dashoffset: 100; opacity: 0; }
    50% { opacity: 1; }
    100% { stroke-dashoffset: 0; opacity: 0; }
  }
  @keyframes grid-slide {
    0% { transform: translateY(0); }
    100% { transform: translateY(40px); }
  }

  .gpu-animate {
    will-change: transform;
    transform-style: preserve-3d;
  }
`;

// --- 1. IMMERSIVE VISUAL (BREATHING CUBE) ---
// HIGH PERFORMANCE: Uses CSS Animation instead of JS Frame Loop
const TesseractVisual = ({ isMobile }: { isMobile: boolean }) => {
  const sizeClass = isMobile ? "w-12 h-12" : "w-20 h-20";
  const minZ = isMobile ? "28px" : "46px";
  const maxZ = isMobile ? "36px" : "60px";

  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-1000 overflow-visible">
        <style>{`
          @keyframes spin-cube {
            0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
            100% { transform: rotateX(360deg) rotateY(720deg) rotateZ(360deg); }
          }
          @keyframes breathe-z {
            0%, 100% { transform: translateZ(${minZ}); }
            50% { transform: translateZ(${maxZ}); }
          }
        `}</style>
        <div style={{ transform: 'rotateX(35deg) rotateY(45deg)', transformStyle: 'preserve-3d' }}>
            <div 
                className={`relative ${sizeClass} gpu-animate`}
                style={{ 
                    animation: 'spin-cube 20s linear infinite',
                    transformStyle: 'preserve-3d'
                }}
            >
                {/* Faces */}
                {[
                  { rotate: 'rotateY(0deg)' },
                  { rotate: 'rotateY(90deg)' },
                  { rotate: 'rotateY(180deg)' },
                  { rotate: 'rotateY(-90deg)' },
                  { rotate: 'rotateX(90deg)' },
                  { rotate: 'rotateX(-90deg)' }
                ].map((face, i) => (
                  <div key={i} className="absolute inset-0" style={{ transform: face.rotate, transformStyle: 'preserve-3d' }}>
                     <div 
                        className="absolute inset-0 border-2 border-accent/60"
                        style={{ animation: 'breathe-z 4s ease-in-out infinite' }}
                     />
                  </div>
                ))}
                
                {/* Inner Core */}
                <div 
                    className="absolute inset-4 bg-gradient-to-br from-purple-500 via-pink-500 to-accent opacity-80 blur-md rounded-full gpu-animate"
                    style={{ 
                        animation: 'pulse-glow 2s infinite ease-in-out',
                        transformOrigin: 'center'
                    }}
                />
                <div className="absolute inset-4 border border-white/50 shadow-[0_0_15px_white] animate-pulse rounded-full"></div>
            </div>
        </div>
    </div>
  );
};

// --- 2. LITE VISUAL (DATA HYPER-TUNNEL) ---
// HIGH PERFORMANCE: Replaced background-position (Paint) with transform (Composite)
const LiteStreamVisual = ({ isMobile }: { isMobile: boolean }) => {
  return (
    <div className="relative w-full h-full flex justify-center items-center overflow-hidden bg-[#050505]">
        <style>{`
          @keyframes lightning-flash {
            0%, 100% { opacity: 0.1; filter: drop-shadow(0 0 2px var(--color-accent)); }
            5% { opacity: 1; filter: drop-shadow(0 0 20px var(--color-accent)) drop-shadow(0 0 40px var(--color-accent)); }
            10% { opacity: 0.2; }
            15% { opacity: 1; filter: drop-shadow(0 0 30px var(--color-accent)); }
            20% { opacity: 0.1; }
            25% { opacity: 0.8; filter: drop-shadow(0 0 15px var(--color-accent)); }
            30% { opacity: 0.1; }
          }
          @keyframes spark-shoot-1 {
            0% { transform: translate(0, 0) scale(1); opacity: 1; }
            100% { transform: translate(-30px, -40px) scale(0); opacity: 0; }
          }
          @keyframes spark-shoot-2 {
            0% { transform: translate(0, 0) scale(1); opacity: 1; }
            100% { transform: translate(40px, -20px) scale(0); opacity: 0; }
          }
          @keyframes spark-shoot-3 {
            0% { transform: translate(0, 0) scale(1); opacity: 1; }
            100% { transform: translate(-20px, 40px) scale(0); opacity: 0; }
          }
          @keyframes spark-shoot-4 {
            0% { transform: translate(0, 0) scale(1); opacity: 1; }
            100% { transform: translate(30px, 30px) scale(0); opacity: 0; }
          }
        `}</style>

        {/* Ambient Glow */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-accent opacity-10 blur-3xl rounded-full" style={{ animation: 'lightning-flash 4s infinite' }}></div>
        </div>

        {/* Central Lighting Core */}
        <div className="relative z-10 flex flex-col items-center justify-center">
            <div className={`relative flex items-center justify-center ${isMobile ? 'w-20 h-20' : 'w-32 h-32'}`}>
                
                {/* Lightning Bolt */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 overflow-visible" style={{ animation: 'lightning-flash 4s infinite' }}>
                    <path 
                        d="M55,10 L30,55 L45,55 L40,90 L70,45 L55,45 Z" 
                        fill="var(--color-accent)" 
                        stroke="white" 
                        strokeWidth="1" 
                    />
                </svg>

                {/* Sparks */}
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="absolute w-1 h-1 bg-white rounded-full" style={{ animation: 'spark-shoot-1 4s infinite 0.1s' }}></div>
                    <div className="absolute w-1.5 h-1.5 bg-accent rounded-full" style={{ animation: 'spark-shoot-2 4s infinite 0.15s' }}></div>
                    <div className="absolute w-1 h-1 bg-white rounded-full" style={{ animation: 'spark-shoot-3 4s infinite 0.05s' }}></div>
                    <div className="absolute w-2 h-2 bg-accent rounded-full" style={{ animation: 'spark-shoot-4 4s infinite 0.2s' }}></div>
                </div>
            </div>
        </div>
    </div>
  );
};

// --- 3. AUTO VISUAL (GEARS) ---
// HIGH PERFORMANCE: Pure CSS Rotation
const Gear = ({ 
    teeth, 
    radius, 
    color, 
    speed, 
    className, 
    style,
    clockwise,
    initialRotation = 0
}: { 
    teeth: number, 
    radius: number, 
    color: string, 
    speed: number, 
    className?: string, 
    style?: React.CSSProperties,
    clockwise: boolean,
    initialRotation?: number
}) => {
    const cx = radius;
    const cy = radius;
    const outerRadius = radius;
    const innerRadius = radius * 0.8; 
    const holeRadius = radius * 0.25;
    
    // Memoize path generation (JS only runs once)
    const gearPath = useMemo(() => {
        let d = "";
        const angleStep = (Math.PI * 2) / teeth;
        
        for (let i = 0; i < teeth; i++) {
            const angle = i * angleStep;
            const toothWidth = angleStep * 0.45; 
            const taper = 0.04; 

            const rOut = outerRadius;
            const rIn = innerRadius;
            
            const a1 = angle - toothWidth/2; 
            const a2 = angle - toothWidth/2 + taper; 
            const a3 = angle + toothWidth/2 - taper; 
            const a4 = angle + toothWidth/2;
            
            const x1 = cx + Math.cos(a1) * rIn;
            const y1 = cy + Math.sin(a1) * rIn;
            const x2 = cx + Math.cos(a2) * rOut;
            const y2 = cy + Math.sin(a2) * rOut;
            const x3 = cx + Math.cos(a3) * rOut;
            const y3 = cy + Math.sin(a3) * rOut;
            const x4 = cx + Math.cos(a4) * rIn;
            const y4 = cy + Math.sin(a4) * rIn;
            
            if (i === 0) d += `M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`;
            else d += ` L ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4}`;
        }
        d += " Z";
        return d;
    }, [teeth, radius]);

    // Calculate animation duration based on speed
    const duration = 10 / Math.abs(speed);
    const animationName = clockwise ? 'spin-gear-cw' : 'spin-gear-ccw';

    return (
        <div 
            className={`absolute flex items-center justify-center ${className} gpu-animate`}
            style={{ 
                width: radius * 2, 
                height: radius * 2,
                ...style,
                // Combine initial rotation with CSS animation
                transform: `rotate(${initialRotation}deg)`, // Static offset
            }}
        >
            {/* Inner rotating container to handle the infinite spin */}
            <div 
                className="w-full h-full gpu-animate"
                style={{
                    animation: `${animationName} ${duration}s linear infinite`
                }}
            >
                <svg width={radius * 2} height={radius * 2} viewBox={`0 0 ${radius * 2} ${radius * 2}`}>
                    <path d={gearPath} fill="none" stroke={color} strokeWidth="1.5" />
                    <path d={gearPath} fill={color} fillOpacity="0.1" stroke="none" />
                    <circle cx={cx} cy={cy} r={holeRadius} stroke={color} strokeWidth="1.5" fill="#000" />
                    <circle cx={cx} cy={cy} r={holeRadius * 0.4} fill={color} opacity="0.5" />
                    <circle cx={cx} cy={cy} r={innerRadius * 0.6} stroke={color} strokeWidth="0.5" strokeDasharray="2 3" opacity="0.3" />
                </svg>
            </div>
        </div>
    );
};

const AutoGearsVisual = ({ isMobile }: { isMobile: boolean }) => {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#050505] overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

        <div className={`relative w-[300px] h-[250px] ${isMobile ? 'scale-[0.4]' : 'scale-100'} origin-center flex items-center justify-center`}>
            
            {/* Background connection lines - Static */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" style={{ left: 0, top: 0 }}>
                <path d="M101,107 L191,107 L191,171 L237,171" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="101" cy="107" r="4" fill="white" />
                <circle cx="191" cy="107" r="4" fill="white" />
                <circle cx="191" cy="171" r="4" fill="white" />
                <circle cx="237" cy="171" r="4" fill="white" />
            </svg>

            {/* Gears with CSS Animation */}
            <Gear 
                teeth={24} 
                radius={58} 
                color="rgba(255,255,255,0.3)" 
                speed={1} 
                clockwise={true}
                style={{ left: 43, top: 49 }} 
                initialRotation={0}
            />

            <Gear 
                teeth={16} 
                radius={38} 
                color="var(--color-accent)" 
                speed={1.5} 
                clockwise={false}
                style={{ left: 153, top: 69 }} 
                initialRotation={11.25} 
            />

            <Gear 
                teeth={12} 
                radius={29} 
                color="rgba(255,255,255,0.4)" 
                speed={2} 
                clockwise={true}
                style={{ left: 162, top: 142 }} 
                initialRotation={0} 
            />
            
            <Gear 
                teeth={8} 
                radius={19} 
                color="var(--color-accent)" 
                speed={3} 
                clockwise={false}
                style={{ left: 218, top: 152 }} 
                initialRotation={22.5} 
            />
        </div>
    </div>
  );
};

// --- INTERACTIVE CARD ---
// Only enable 3D tilt on Desktop. Mobile gets static card to save resources.
const ChoiceCard = ({ 
    title, 
    subtitle, 
    icon: Icon, 
    visual, 
    onClick, 
    isActive,
    isMobile
}: { 
    title: string; 
    subtitle: string; 
    icon: any; 
    visual: React.ReactNode; 
    onClick: () => void; 
    isActive: boolean; 
    isMobile: boolean;
}) => {
    // 3D Tilt Logic - Enabled ONLY on Desktop
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [5, -5]);
    const rotateY = useTransform(x, [-100, 100], [-5, 5]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isMobile) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const cardStyle = (!isMobile) 
        ? { rotateX, rotateY, zIndex: isActive ? 50 : 1, transformStyle: 'preserve-3d' as const } 
        : { zIndex: isActive ? 50 : 1 };

    return (
        <motion.div
            style={cardStyle}
            className={`
                relative w-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 group perspective-1000
                ${isMobile ? 'h-[140px] mb-3' : 'h-[280px] md:h-[400px]'}
                ${isActive ? 'ring-1 ring-accent opacity-100' : 'opacity-80 border border-white/10'}
                bg-[#080808] shadow-2xl
            `}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { if(!isMobile) { x.set(0); y.set(0); } }}
            onClick={onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div className={`absolute inset-0 ${isMobile ? 'h-full w-[120px] border-r border-white/5 bg-black/30' : 'h-[60%] w-full bg-black/50'} overflow-hidden`}>
                {visual}
                {!isMobile && <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent"></div>}
            </div>

            <div className={`absolute bottom-0 left-0 right-0 ${isMobile ? 'left-[120px] top-0 p-4 flex flex-col justify-center' : 'p-6 md:p-8 flex flex-col justify-end h-full'} pointer-events-none transform translate-z-10`}>
                {isMobile ? (
                    <>
                        <div className="flex items-center gap-2 mb-1.5">
                            <Icon size={18} className="text-accent"/>
                            <h3 className="text-base font-display font-bold text-white leading-none">{title}</h3>
                        </div>
                        <p className="text-[11px] text-gray-400 font-light leading-snug">{subtitle}</p>
                    </>
                ) : (
                    <>
                        <div className="w-12 h-12 mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-accent group-hover:text-black transition-colors duration-300">
                            <Icon size={24} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-display font-bold text-white leading-none mb-2">{title}</h3>
                        <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed max-w-[90%]">
                            {subtitle}
                        </p>
                        
                        <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                            <span>Initialize</span> <ChevronRight size={12} />
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    );
};

const WelcomeScreen: React.FC = () => {
  const { setViewMode, updateRobotPreferences, revealRobot } = useGuidance();
  const { currentTheme, setThemeId } = useTheme();
  
  // LOGIC: If screen width < 768px (Mobile), do NOT show this screen initially.
  // Instead, default to 'false' (hidden) so we skip the laggy 3D renders.
  const [isVisible, setIsVisible] = useState(() => {
      if (typeof window !== 'undefined') {
          return window.innerWidth >= 768; // Only visible on Desktop
      }
      return true;
  });
  
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const isMobile = useIsMobile();

  // On mount, if it's mobile, force the app into 'minimal' mode immediately.
  useEffect(() => {
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
          setViewMode('minimal');
      }
  }, [setViewMode]);

  const handleChoice = (choice: 'standard' | 'minimal' | 'guidance') => {
    if (choice === 'guidance') {
      setViewMode('standard');
      updateRobotPreferences({ presentationMode: true });
      revealRobot(); 
    } else if (choice === 'minimal') {
      setViewMode('minimal');
    } else {
      setViewMode('standard');
      revealRobot();
    }
    setIsVisible(false);
  };

  const handleClose = () => {
      setViewMode('minimal');
      setIsVisible(false);
  };

  const getThemeRgb = () => {
      const hex = currentTheme.colors.accent;
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `${r}, ${g}, ${b}`;
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-y-auto overflow-x-hidden font-sans bg-black selection:bg-accent selection:text-black"
        >
          <style>{cssStyles}</style>
          {/* BACKGROUND */}
          <div className="absolute inset-0 bg-black z-0 pointer-events-none">
             <div 
                className="absolute inset-0 opacity-30"
                style={{
                    background: `radial-gradient(circle at 50% 50%, rgba(${getThemeRgb()}, 0.2) 0%, transparent 70%)`
                }}
             />
             
             {/* Optimized Particles: CSS Animation, Reduced Count */}
             {[...Array(6)].map((_, i) => (
                 <div
                    key={i}
                    className="absolute bg-white rounded-full opacity-20 gpu-animate"
                    style={{
                        width: Math.random() * 2 + 1,
                        height: Math.random() * 2 + 1,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100 + 50}%`,
                        animation: `float-particle ${Math.random() * 5 + 10}s linear infinite`,
                        animationDelay: `-${Math.random() * 5}s`
                    }}
                 />
             ))}
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          </div>

          <div className="relative z-10 w-full max-w-[1400px] min-h-screen flex flex-col items-center justify-center p-4 md:p-12">
            
            {/* Header */}
            <div className={`flex flex-col items-center gap-3 md:gap-6 ${isMobile ? 'mb-6 mt-4' : 'mb-12'} text-center`}>
                <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono tracking-widest text-gray-400 mb-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        SYSTEM ONLINE v2.5
                    </div>
                    <h1 className={`font-display font-black text-white tracking-tighter mb-1 ${isMobile ? 'text-3xl' : 'text-4xl md:text-6xl'} glitch-text`}>
                        SELECT <span style={{ color: currentTheme.colors.accent }}>PROTOCOL</span>
                    </h1>
                    <p className="text-gray-400 font-mono text-[10px] uppercase tracking-[0.2em]">Configure experience level</p>
                </motion.div>

                {/* Color Selector */}
                <div className="flex gap-2 bg-black/50 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
                    {THEMES.map(theme => (
                        <button
                            key={theme.id}
                            onClick={() => setThemeId(theme.id)}
                            className={`w-6 h-6 md:w-5 md:h-5 rounded-full transition-transform hover:scale-125 border-2 ${currentTheme.id === theme.id ? 'border-white scale-110' : 'border-transparent'}`}
                            style={{ backgroundColor: theme.colors.accent }}
                            title={theme.name}
                        />
                    ))}
                </div>
            </div>

            {/* Cards Grid */}
            <div 
                className={`grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 w-full max-w-6xl ${isMobile ? 'mb-4' : ''}`}
                onMouseLeave={() => setHoveredCard(null)}
            >
                <div onMouseEnter={() => setHoveredCard('standard')}>
                    <ChoiceCard 
                        title="IMMERSIVE"
                        subtitle={isMobile ? "High-Fidelity 3D Environment" : "High-Fidelity 3D Environment. Recommended for desktop."}
                        icon={Box}
                        visual={<TesseractVisual isMobile={isMobile} />}
                        onClick={() => handleChoice('standard')}
                        isActive={hoveredCard === 'standard'}
                        isMobile={isMobile}
                    />
                </div>

                <div onMouseEnter={() => setHoveredCard('minimal')}>
                    <ChoiceCard 
                        title="LITE MODE"
                        subtitle={isMobile ? "Fast & Simple. Text-focused." : "Low-Latency Protocol. Text-focused and resource-efficient."}
                        icon={Zap}
                        visual={<LiteStreamVisual isMobile={isMobile} />}
                        onClick={() => handleChoice('minimal')}
                        isActive={hoveredCard === 'minimal'}
                        isMobile={isMobile}
                    />
                </div>

                <div onMouseEnter={() => setHoveredCard('guidance')}>
                    <ChoiceCard 
                        title="AUTO PILOT"
                        subtitle={isMobile ? "Guided Tour Sequence" : "Guided Navigation. Automated tour sequence."}
                        icon={Bot}
                        visual={<AutoGearsVisual isMobile={isMobile} />}
                        onClick={() => handleChoice('guidance')}
                        isActive={hoveredCard === 'guidance'}
                        isMobile={isMobile}
                    />
                </div>
            </div>

            <motion.button 
                onClick={handleClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-2 md:mt-12 text-gray-500 hover:text-white text-[10px] font-mono uppercase tracking-widest flex items-center gap-2 group pb-4 md:pb-0"
            >
                <span>Skip Intro</span>
                <X size={12} className="group-hover:rotate-90 transition-transform" />
            </motion.button>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;
