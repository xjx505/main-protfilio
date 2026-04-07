
import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, MessageCircle, ArrowDownRight, Monitor, ChevronDown, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RevealText } from './ui/RevealText';
import ThreeRobot from './ThreeRobot';
import Suckable from './ui/Suckable';
import { useEasterEgg } from '../contexts/EasterEggContext';
import { useTheme } from '../contexts/ThemeContext';

const Contact: React.FC = () => {
  const [robotExpression, setRobotExpression] = useState<'neutral' | 'happy' | 'suspicious'>('neutral');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { triggerConfetti, unlockAchievement } = useEasterEgg();
  const { currentTheme } = useTheme();
  
  const handleGoldClick = (e: React.MouseEvent) => {
    triggerConfetti(e.clientX, e.clientY);
    unlockAchievement('Midas Touch');
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText('60321021@udst.edu.qa');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 5000);
  };

  const getThemeWord = () => {
    switch (currentTheme.id) {
        case 'cyber-blue': return 'BLUE.';
        case 'rose-glitch': return 'PINK.';
        case 'hacker': return 'GREEN.';
        case 'royal': return 'PURPLE.';
        case 'crimson-moon': return 'RED.';
        default: return 'GOLD.';
    }
  };

  return (
    // Z-Index 50: Topmost layer.
    <footer id="contact" className="relative z-50 pt-16 md:pt-24 pb-12 overflow-hidden w-full bg-black">
      
      {/* Hidden SEO Text */}
      <span className="sr-only">
        Official Portfolio of Abedalraheem Alagha - IT Student, Developer, and Researcher.
      </span>

      {/* --- 1. INDUSTRIAL TOP BEAM STRUCTURE --- */}
      <div className="absolute top-0 left-0 w-full h-32 pointer-events-none overflow-hidden z-10">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10"></div>
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1000 20" preserveAspectRatio="none">
              <path d="M0,0 L150,0 L200,20 L400,20" fill="none" stroke="url(#gradient-left)" strokeWidth="1" opacity="0.3" vectorEffect="non-scaling-stroke" />
              <path d="M1000,0 L850,0 L800,20 L600,20" fill="none" stroke="url(#gradient-right)" strokeWidth="1" opacity="0.3" vectorEffect="non-scaling-stroke" />
              <defs>
                  <linearGradient id="gradient-left" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--color-border)" stopOpacity="0" />
                      <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="var(--color-border)" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gradient-right" x1="100%" y1="0%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="var(--color-border)" stopOpacity="0" />
                      <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="var(--color-border)" stopOpacity="0" />
                  </linearGradient>
              </defs>
          </svg>
      </div>

      {/* --- 2. CENTER LOCKING MECHANISM --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
          <div className="relative flex flex-col items-center">
              <div className="bg-[#080808] border border-white/10 border-t-0 rounded-b-xl px-4 md:px-8 py-2 md:py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-4 md:gap-6 relative">
                  <div className="flex flex-col gap-1">
                      <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
                      <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_#ef4444]"></div>
                  </div>
                  <div className="flex flex-col items-center">
                      <span className="text-[8px] md:text-[9px] text-gray-400 font-mono uppercase tracking-widest mb-0.5">System Link</span>
                      <span className="text-[10px] md:text-sm font-mono text-accent tracking-[0.25em] font-bold whitespace-nowrap text-shadow-sm">
                          START_TRANSMISSION
                      </span>
                  </div>
                  <div className="flex flex-col gap-1">
                      <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-800 rounded-full"></div>
                      <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_#ef4444]"></div>
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-accent/30 blur-[4px]"></div>
              </div>
              <div className="w-[1px] h-8 bg-gradient-to-b from-white/10 to-transparent"></div>
          </div>
      </div>

      {/* --- 3. SIDE TECHNICAL RAILS --- */}
      <div className="absolute top-0 bottom-0 left-0 w-16 hidden 2xl:flex flex-col items-center py-12 z-20 pointer-events-none">
          <div className="h-full w-[1px] bg-white/5 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-[1px] bg-white/20"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-[1px] bg-white/20"></div>
              <motion.div 
                className="absolute left-1/2 -translate-x-1/2 w-1 h-8 bg-accent/20 rounded-full"
                animate={{ top: ["10%", "90%", "10%"] }}
                transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              />
          </div>
      </div>
      <div className="absolute top-0 bottom-0 right-0 w-16 hidden 2xl:flex flex-col items-center py-12 z-20 pointer-events-none">
          <div className="h-full w-[1px] bg-white/5 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-[1px] bg-white/20"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-[1px] bg-white/20"></div>
              <motion.div 
                className="absolute left-1/2 -translate-x-1/2 w-1 h-8 bg-accent/20 rounded-full"
                animate={{ top: ["90%", "10%", "90%"] }}
                transition={{ duration: 10, ease: "linear", repeat: Infinity }}
              />
          </div>
      </div>

      {/* --- 4. MAIN CONTENT --- */}
      <div className="relative z-20 max-w-[95vw] 2xl:max-w-[1600px] mx-auto px-4 md:px-16 pt-12 md:pt-16">
        
        {/* Massive Call To Action */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-12 md:mb-24 gap-8 lg:gap-12 border-b border-white/5 pb-8 md:pb-12">
          
          <div className="relative z-20 w-full md:w-auto text-center md:text-left">
            <Suckable>
              <RevealText>
                <h2 className="font-display text-[10vw] md:text-[8vw] lg:text-[7rem] 2xl:text-[8rem] font-bold text-main leading-[0.9] tracking-tighter">
                  LET'S BUILD
                </h2>
              </RevealText>
            </Suckable>
            <Suckable>
              <RevealText delay={0.1}>
                <div className="flex items-baseline justify-center md:justify-start gap-2 md:gap-8">
                    <h2 className="font-display text-[10vw] md:text-[8vw] lg:text-[7rem] 2xl:text-[8rem] font-bold text-main leading-[0.9] tracking-tighter">
                    SOMETHING
                    </h2>
                    <ArrowDownRight className="text-gray-700 w-6 h-6 md:w-16 md:h-16 lg:w-24 lg:h-24 hidden md:block" strokeWidth={1} />
                </div>
              </RevealText>
            </Suckable>
            <Suckable>
              <RevealText delay={0.2}>
                <h2 
                    className="font-display text-[10vw] md:text-[8vw] lg:text-[7rem] 2xl:text-[8rem] font-bold text-accent leading-[0.9] tracking-tighter cursor-pointer select-none active:scale-95 transition-transform hover:text-white"
                    onClick={handleGoldClick}
                >
                  {getThemeWord()}
                </h2>
              </RevealText>
            </Suckable>
          </div>
          
          {/* Contact Actions Cards - Right Aligned */}
          <div className="flex flex-col gap-3 w-full lg:w-auto min-w-[300px] relative z-20 lg:mb-4">
            <Suckable>
              <button 
                onClick={handleCopyEmail}
                className="group flex items-center justify-between w-full p-1 pl-5 pr-2 bg-white/5 border border-white/10 hover:border-accent hover:bg-black/80 backdrop-blur-sm rounded-full transition-all duration-300"
                onMouseEnter={() => setRobotExpression('suspicious')}
                onMouseLeave={() => setRobotExpression('neutral')}
              >
                <div className="flex flex-col items-start text-left">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-0.5">Primary Frequency</span>
                    <span className="text-sm md:text-lg font-bold text-white group-hover:text-accent transition-colors">60321021@udst.edu.qa</span>
                </div>
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-colors ${copiedEmail ? 'bg-green-500 text-black' : 'bg-white/10 text-white group-hover:bg-accent group-hover:text-black'}`}>
                    {copiedEmail ? <Check size={18} /> : <Copy size={18} />}
                </div>
              </button>
            </Suckable>

            <Suckable>
              <a 
                href="tel:+97466637880" 
                className="group flex items-center justify-between w-full p-1 pl-5 pr-2 bg-white/5 border border-white/10 hover:border-accent hover:bg-black/80 backdrop-blur-sm rounded-full transition-all duration-300"
                onMouseEnter={() => setRobotExpression('happy')}
                onMouseLeave={() => setRobotExpression('neutral')}
              >
                <div className="flex flex-col items-start text-left">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-0.5">Secure Line</span>
                    <span className="text-sm md:text-lg font-bold text-white group-hover:text-accent transition-colors">+974 6663 7880</span>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 text-white group-hover:bg-accent group-hover:text-black flex items-center justify-center transition-colors">
                    <Phone size={18} />
                </div>
              </a>
            </Suckable>
          </div>
        </div>

        {/* Middle Section: Robot & Links */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px_1fr] gap-8 md:gap-12 items-center mb-16">
            
            {/* Left Links */}
            <div className="flex flex-col gap-6 order-2 lg:order-1 text-center lg:text-left">
                <Suckable>
                    <div className="flex flex-col gap-3">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest flex items-center justify-center lg:justify-start gap-2">
                            <span className="w-1 h-1 bg-accent rounded-full"></span> Social Uplink
                        </span>
                        <div className="flex gap-4 justify-center lg:justify-start">
                            <a href="https://www.linkedin.com/in/abed505" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:border-accent hover:text-accent text-xs md:text-sm font-bold uppercase tracking-wider transition-all">LinkedIn</a>
                            <a href="https://wa.me/97466637880" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:border-accent hover:text-accent text-xs md:text-sm font-bold uppercase tracking-wider transition-all">WhatsApp</a>
                        </div>
                    </div>
                </Suckable>

                <Suckable>
                    <div className="flex flex-col gap-1 md:gap-2">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Base of Operations</span>
                        <div className="text-xl md:text-2xl font-display font-bold text-white">Doha, Qatar</div>
                        <div className="text-xs md:text-sm text-gray-400">University of Doha for Science and Technology</div>
                    </div>
                </Suckable>
            </div>

            {/* Center Robot */}
            <div className="w-full flex flex-col items-center order-1 lg:order-2 h-auto relative">
                <div className="w-full h-[200px] md:h-[400px] relative flex justify-center">
                    {/* Robot Platform */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-32 md:w-48 h-8 md:h-12 bg-accent/5 rounded-[100%] blur-xl"></div>
                    <Suckable className="w-full h-full pointer-events-auto">
                        <ThreeRobot expression={robotExpression} />
                    </Suckable>
                </div>
            </div>

            {/* Right Status */}
            <div className="flex flex-col gap-6 order-3 lg:text-right text-center">
                <Suckable>
                    <div className="flex flex-col lg:items-end gap-2">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Navigation</span>
                        <nav className="flex flex-col lg:items-end gap-1 text-sm font-medium text-gray-300">
                            <Link to="/" className="hover:text-accent transition-colors">Initialize (Intro)</Link>
                            <Link to="/about" className="hover:text-accent transition-colors">User Profile (About)</Link>
                            <Link to="/projects" className="hover:text-accent transition-colors">Archives (Works)</Link>
                        </nav>
                    </div>
                </Suckable>

                <Suckable>
                    <div className="flex flex-col lg:items-end gap-2">
                        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">System Status</span>
                        <div className="font-mono text-[10px] md:text-xs text-accent bg-accent/10 px-3 py-1 rounded w-fit border border-accent/20 mx-auto lg:mx-0">
                            ALL SYSTEMS NOMINAL
                        </div>
                        <div className="text-[10px] text-gray-600 font-mono mt-1">
                            CPU: 12% // MEM: 34% // NET: SECURE
                        </div>
                    </div>
                </Suckable>
            </div>
        </div>

        {/* Footer Rail Bottom */}
        <div className="relative border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          
          <Suckable>
            <span>© 2026 Abedalraheem Alagha.</span>
          </Suckable>

          {/* Decorative Center Mark */}
          <div className="flex items-center gap-2 opacity-50">
             <div className="w-8 md:w-12 h-[1px] bg-gray-700"></div>
             <div className="w-1.5 h-1.5 border border-gray-700 rotate-45"></div>
             <div className="w-8 md:w-12 h-[1px] bg-gray-700"></div>
          </div>

          <Suckable className="flex items-center gap-4 md:gap-6">
             <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span>V.2.0.5</span>
             </div>
             <span className="hidden md:inline text-gray-700">|</span>
             <span className="hover:text-accent cursor-help transition-colors">RELEASE_CANDIDATE</span>
          </Suckable>
        </div>

      </div>
      
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
    </footer>
  );
};

export default Contact;
