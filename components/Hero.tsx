
import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from './ui/RevealText';
import CipherText from './ui/CipherText';
import Suckable from './ui/Suckable';
import InteractiveGrid from './ui/InteractiveGrid';
import { useTheme } from '../contexts/ThemeContext';

const Hero: React.FC = () => {
  const { currentTheme } = useTheme();
  const isWindows = currentTheme.id === 'windows-os';

  return (
    <section id="intro" className="relative flex flex-col justify-start overflow-hidden px-6 md:px-12 lg:px-24 pb-20 border-b border-white/5 min-h-[90vh]">
      
      {/* 
        INVISIBLE SEO HEADER 
      */}
      <h1 className="sr-only">Abedalraheem Alagha | Official Portfolio</h1>

      <InteractiveGrid className="z-0" />

      <div className="w-full z-10 flex flex-col justify-start pt-32 md:pt-48 lg:pt-44 relative pointer-events-none">
        
        {/* Top Left System Status */}
        <div 
            className="absolute top-28 md:top-32 left-0 hidden lg:flex flex-col gap-1 font-mono text-[10px] text-gray-400 tracking-widest pointer-events-auto" 
            aria-label="System status dashboard"
            data-guidance-target="sys-online"
        >
           <div className="flex items-center gap-2">
             <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isWindows ? 'bg-[#000080]' : 'bg-accent shadow-[0_0_8px_var(--color-accent)]'}`}></span>
             <span className={isWindows ? 'text-black' : ''}>SYSTEM: ONLINE</span>
           </div>
           <div className="flex items-center gap-2">
             <span className={`w-1.5 h-1.5 rounded-full ${isWindows ? 'bg-[#000080]' : 'bg-accent'}`}></span>
             <span className={isWindows ? 'text-black' : ''}>SECURE_CONNECTION</span>
           </div>
        </div>

        <div className="flex flex-col items-center lg:items-start text-center lg:text-left pointer-events-auto">
          
          <Suckable className="mb-6 md:mb-8 flex justify-center lg:justify-start">
            <RevealText delay={0}>
              <h2 className={`font-display text-sm md:text-2xl lg:text-4xl font-medium tracking-wide px-4 py-2 ${isWindows ? 'bg-[#c0c0c0] text-black border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white rounded-none' : 'text-gray-400 border border-white/10 rounded-full bg-black/30 backdrop-blur-sm'}`}>
                <span className={`${isWindows ? 'text-[#000080]' : 'text-accent'} mr-2`}>{isWindows ? 'C:\\>' : 'root@abed:~$'}</span> {isWindows ? 'HELLO_WORLD.EXE' : 'Hello World.'}
              </h2>
            </RevealText>
          </Suckable>

          <div className="flex flex-col animate-float mt-2">
            <Suckable>
              <RevealText delay={0.1}>
                <h2 className="text-[10vw] md:text-[11vw] lg:text-[7.5rem] xl:text-[8.5rem] font-display font-bold text-white tracking-tighter leading-[0.9] lg:leading-[0.85]">
                  <CipherText text="FULL-TIME" />
                </h2>
              </RevealText>
            </Suckable>
            
            <Suckable>
              <RevealText delay={0.2}>
                <h2 className={`text-[10vw] md:text-[11vw] lg:text-[7.5rem] xl:text-[8.5rem] font-display font-bold tracking-tighter leading-[0.9] lg:leading-[0.85] ${isWindows ? 'bg-[#000080] text-white px-4 inline-block' : 'text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent bg-300% animate-shine'}`}>
                  <CipherText text="STUDENT" />
                </h2>
              </RevealText>
            </Suckable>

            <Suckable>
              <RevealText delay={0.3}>
                <h2 className="text-[10vw] md:text-[11vw] lg:text-[7.5rem] xl:text-[8.5rem] font-display font-bold text-white tracking-tighter leading-[0.9] lg:leading-[0.85]">
                  & <CipherText text="MAKER." />
                </h2>
              </RevealText>
            </Suckable>
          </div>

        </div>

      </div>

      {/* Vertical Side Text */}
      <div className="hidden lg:block absolute right-12 top-1/2 transform -translate-y-1/2 z-20 pointer-events-auto">
        <Suckable>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className={`h-24 w-[1px] ${isWindows ? 'bg-black' : 'bg-gradient-to-b from-transparent to-gray-400'}`}></div>
            <p className={`text-vertical text-xs font-bold tracking-[0.3em] uppercase whitespace-nowrap ${isWindows ? 'text-black' : 'text-gray-400'}`}>
              Abedalraheem Alagha
            </p>
            <div className={`h-24 w-[1px] ${isWindows ? 'bg-black' : 'bg-gradient-to-t from-transparent to-gray-400'}`}></div>
          </motion.div>
        </Suckable>
      </div>

      {/* Scroll Indicator - Hidden on mobile to prevent overlap */}
      <Suckable className="pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex-col items-center gap-2 hidden md:flex"
        >
          <span className={`text-[10px] uppercase tracking-[0.5em] font-mono font-bold ${isWindows ? 'text-[#000080]' : 'text-accent'}`}>Scroll_Down</span>
          <div className={`w-[1px] h-8 ${isWindows ? 'bg-[#000080]' : 'bg-gradient-to-b from-accent to-transparent'}`}></div>
        </motion.div>
      </Suckable>

    </section>
  );
};

export default Hero;
