
import React from 'react';
import Section from './ui/Section';
import Suckable from './ui/Suckable';
import { motion } from 'framer-motion';
import SpotlightCard from './ui/SpotlightCard';
import TiltCard from './ui/TiltCard';
import { Layers, Cpu, Wrench } from 'lucide-react';
import ArduinoBoard from './ui/ArduinoBoard';
import { useTheme } from '../contexts/ThemeContext';

const Fabrication: React.FC = () => {
  const { currentTheme } = useTheme();

  const artifacts = [
    {
      id: 'fab-origami', 
      title: 'ORIGAMI',
      subtitle: 'PAPER ARCHITECT',
      material: 'CELLULOSE',
      icon: <Layers size={24} />, 
      desc: 'Professional Level. Geometry without limits.',
      visual: (
        // FIXED SIZE: Height constrained to 160px, width auto. prevents "too big" issue.
        <div className="w-full h-full flex items-center justify-center relative text-accent p-4">
           <div className="relative h-[160px] w-auto aspect-[2/3] flex items-center justify-center">
             <motion.div 
               className="relative w-full h-full flex items-center justify-center"
               initial="idle"
               whileHover="active"
               animate="idle"
             >
                <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full opacity-50"></div>

                {/* Parrot SVG */}
                <motion.div 
                  className="relative z-10 w-full h-full flex items-center justify-center"
                  variants={{
                      idle: { y: 0, filter: 'brightness(1)' },
                      active: { y: -10, filter: 'brightness(1.2) drop-shadow(0 10px 20px currentColor)', transition: { duration: 0.4 } }
                  }}
                >
                   <svg width="100%" height="100%" viewBox="0 0 286 448" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-contain">
                      <path d="M3.5593 320.088C2.72486 320.548 1.78044 319.691 2.15799 318.816L107.627 74.366C107.836 73.8798 108.389 73.6414 108.886 73.8224L228.289 117.241C228.71 117.394 228.977 117.808 228.945 118.255L223.04 198.46C223.015 198.797 222.822 199.098 222.526 199.262L3.5593 320.088Z" fill="currentColor" style={{ opacity: 0.9 }}/>
                      <path d="M221.468 106.963C222.453 108.599 220.804 110.553 219.026 109.857L120.808 71.4037C119.621 70.939 119.166 69.497 119.871 68.435L159.251 9.13399C160.063 7.91058 161.873 7.95075 162.631 9.209L221.468 106.963Z" fill="currentColor" style={{ filter: 'brightness(1.2)' }}/>
                      <path d="M228.952 106.054C228.63 107.897 226.179 108.328 225.248 106.705L165.719 2.99563C164.954 1.6623 165.917 1.59654e-06 167.454 1.57115e-06L245.12 2.88726e-07C246.362 2.68212e-07 247.304 1.12077 247.09 2.34455L228.952 106.054Z" fill="currentColor" style={{ filter: 'brightness(0.8)' }}/>
                      <ellipse cx="217.5" cy="25" rx="9" ry="10" fill="#000000"/>
                      <path d="M242.087 63L254.5 72.5L260.5 79L252 83L238.087 86L239.5 75.5L242.087 63Z" fill="currentColor" style={{ filter: 'brightness(1.4)' }}/>
                      <path d="M0 298.764L85.8494 98.1174L93 98.1174L7 298.764L0 298.764Z" fill="currentColor" style={{ filter: 'brightness(0.7)' }}/>
                      <path d="M103.367 269.888L200.867 216.888L186.367 252.888L103.367 294.888L103.367 269.888Z" fill="currentColor" />
                      <path d="M169.5 304L138 283L183.982 260.139L169.5 304Z" fill="currentColor" style={{ filter: 'brightness(1.1)' }}/>
                      <path d="M208.5 289L180.073 282.857L184.22 273.328L208.5 289Z" fill="currentColor" style={{ filter: 'brightness(0.8)' }}/>
                      <path d="M212.5 318L198 289.716L209.5 292L212.5 318Z" fill="currentColor"/>
                      <path d="M14 447.5L57.5 295L100 274L97.5 372L14 447.5Z" fill="currentColor" style={{ filter: 'brightness(0.9)' }}/>
                      <path d="M206.289 314.649L188.258 294.536L194.751 290.225L206.289 314.649Z" fill="currentColor" style={{ filter: 'brightness(0.7)' }}/>
                      <rect x="259.828" y="30.4139" width="9.44786" height="36.195" transform="rotate(11.6804 259.828 30.4139)" fill="currentColor"/>
                      <rect x="266.386" y="42.1158" width="9.30672" height="24.1341" transform="rotate(11.6804 266.386 42.1158)" fill="currentColor" style={{ filter: 'brightness(1.2)' }}/>
                      <path d="M252.77 7.50001L268.5 33L285.5 62L281.77 69L268.5 97L263.5 75.5L242.5 58L244.771 33L252.77 7.50001Z" fill="currentColor" style={{ filter: 'brightness(0.8)' }}/>
                      <path d="M181.5 285.5L193.5 289L206.5 315.5L191.5 299.5H177.5L181.5 285.5Z" fill="currentColor"/>
                   </svg>
                </motion.div>
             </motion.div>
           </div>
        </div>
      )
    },
    {
      id: 'fab-hardware',
      title: 'HARDWARE',
      subtitle: 'HOME LAB',
      material: 'SILICON',
      icon: <Cpu size={24} />,
      desc: 'ESP32. Arduino. Custom PCBs. Welding.',
      visual: (
        // CONSTRAINED CONTAINER
        <div className="w-full h-full flex items-center justify-center relative p-4">
           <div className="h-[160px] w-auto max-w-full flex items-center justify-center">
             <ArduinoBoard />
           </div>
        </div>
      )
    },
    {
      id: 'fab-assemblage',
      title: 'ASSEMBLAGE',
      subtitle: 'SCRAP ART',
      material: 'E-WASTE',
      icon: <Wrench size={24} />, 
      desc: 'Trash to Treasure. Mushroom & Scrap Art.',
      visual: (
        // CONSTRAINED CONTAINER
        <div className="w-full h-full flex items-center justify-center relative p-4">
           <div className="h-[160px] w-auto aspect-square flex items-center justify-center">
             <motion.div 
               className="relative w-full h-full flex items-center justify-center text-accent"
               initial="idle"
               whileHover="active"
               animate="idle"
             >
                <svg 
                  viewBox="0 0 200 200" 
                  className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                >
                   <motion.g 
                      style={{ originX: '100px', originY: '100px' }}
                      variants={{
                          idle: { rotate: 0 },
                          active: { rotate: 360, transition: { duration: 20, ease: "linear", repeat: Infinity } }
                      }}
                   >
                      <path d="M100,20 L110,20 L115,40 L125,45 L140,30 L150,35 L145,55 L155,65 L175,60 L180,70 L160,85 L165,95 L185,100 L185,110 L165,115 L160,125 L180,140 L175,150 L155,145 L145,155 L150,175 L140,180 L125,160 L115,165 L110,185 L100,185 L95,165 L85,160 L70,180 L60,175 L65,155 L55,145 L35,150 L30,140 L50,125 L45,115 L25,110 L25,100 L45,95 L50,85 L30,70 L35,60 L55,65 L65,55 L60,35 L70,30 L85,45 L95,40 L100,20 Z" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
                      <circle cx="100" cy="100" r="30" fill="none" stroke="#333" strokeWidth="2" />
                   </motion.g>
                   <path d="M60,60 L140,60 L150,100 L130,160 L70,160 L50,100 Z" fill="#111" stroke="#555" strokeWidth="2" />
                   <path d="M60,60 L90,60 L85,90 L55,85 Z" fill="#222" stroke="#444" strokeWidth="1" />
                   <path d="M110,120 L135,125 L130,155 L105,150 Z" fill="#1a1a1a" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                   <circle cx="65" cy="65" r="2" fill="#888" />
                   <circle cx="85" cy="65" r="2" fill="#888" />
                   <circle cx="60" cy="80" r="2" fill="#888" />
                   <circle cx="140" cy="70" r="2" fill="#888" />
                   <circle cx="120" cy="150" r="2" fill="#888" />
                   <circle cx="90" cy="110" r="15" fill="#000" stroke="#333" strokeWidth="2" />
                   <motion.circle cx="90" cy="110" r="6" fill="currentColor" variants={{ idle: { opacity: 0.6 }, active: { opacity: 1, scale: 1.2, transition: { repeat: Infinity, repeatType: "reverse", duration: 0.5 } } }} />
                   <circle cx="125" cy="105" r="10" fill="#000" stroke="#333" strokeWidth="2" />
                   <circle cx="125" cy="105" r="3" fill="currentColor" opacity="0.8" />
                   <path d="M150,100 C160,100 160,140 140,150" fill="none" stroke="#555" strokeWidth="3" />
                   <path d="M50,100 C40,110 40,130 60,140" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.7" />
                   <rect x="80" y="135" width="40" height="15" rx="2" fill="#050505" stroke="#333" />
                   <line x1="85" y1="135" x2="85" y2="150" stroke="#333" />
                   <line x1="95" y1="135" x2="95" y2="150" stroke="#333" />
                   <line x1="105" y1="135" x2="105" y2="150" stroke="#333" />
                   <line x1="115" y1="135" x2="115" y2="150" stroke="#333" />
                </svg>
                <div className="absolute inset-0 bg-accent/20 blur-[40px] opacity-0 group-hover:opacity-60 transition-opacity duration-500 z-[-1]"></div>
             </motion.div>
           </div>
        </div>
      )
    }
  ];

  return (
    <Section id="fabrication" className="py-20 relative z-20">
      
      <div className="flex flex-col items-center mb-8 md:mb-16 text-center">
        <Suckable>
            <h2 className="font-display text-2xl md:text-6xl font-bold text-white tracking-tight mb-2">
              <span className="select-text cursor-pointer inline-block">THE</span>{' '}
              <span className="text-accent select-text cursor-pointer inline-block">FABRICATION</span>{' '}
              <span className="select-text cursor-pointer inline-block">LAB</span>
            </h2>
        </Suckable>
        <Suckable>
            <div className="h-1 w-16 md:w-24 bg-accent/50 rounded-full"></div>
        </Suckable>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6">
        {artifacts.map((item, i) => (
          <Suckable key={item.id} className="h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="h-full"
              data-guidance-target={item.id}
            >
              <TiltCard className="h-full flex flex-col cursor-target">
                {/* 
                   CRITICAL FIX: 
                   - Padding reduced to p-2 on mobile so the SVG fills the "Red space" completely.
                   - Maintained standard padding for desktop.
                */}
                <SpotlightCard className="h-full bg-black/60 border border-white/10 group relative flex flex-col overflow-hidden rounded-xl shadow-2xl transition-colors duration-500 hover:border-accent/30">
                  
                  {/* Corner Markers */}
                  <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-white/20 group-hover:border-accent transition-colors duration-300 z-30"></div>
                  <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-white/20 group-hover:border-accent transition-colors duration-300 z-30"></div>
                  <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-white/20 group-hover:border-accent transition-colors duration-300 z-30"></div>
                  <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-white/20 group-hover:border-accent transition-colors duration-300 z-30"></div>

                  {/* Header Row */}
                  <div className="w-full px-4 pt-3 md:px-6 md:pt-6 flex justify-between items-start z-30 pointer-events-none">
                    <div className="flex flex-col gap-1">
                        <div className="text-[8px] md:text-[9px] font-mono tracking-widest text-gray-500 uppercase border border-white/10 px-2 py-0.5 rounded w-fit bg-black/50 backdrop-blur-sm">
                            MAT: {item.material}
                        </div>
                    </div>
                    <div className="text-white/30 group-hover:text-accent transition-colors duration-500">
                        {React.cloneElement(item.icon as React.ReactElement<any>, { size: 18, className: "md:w-6 md:h-6" })}
                    </div>
                  </div>

                  {/* Visual Center - EXPANDED SIZE & REMOVED PADDING FOR FULL FILL */}
                  <div className="flex-1 w-full relative h-48 md:h-auto md:min-h-[300px] flex items-center justify-center z-10 my-0">
                     <div className="w-full h-full flex items-center justify-center">
                        {item.visual}
                     </div>
                  </div>

                  {/* Footer Desc */}
                  <div className="w-full px-4 pb-3 md:px-6 md:pb-6 z-30 relative bg-gradient-to-t from-black via-black/80 to-transparent pt-4">
                     <h3 className="text-sm md:text-2xl font-display font-bold text-white group-hover:text-accent transition-colors tracking-tight mb-0.5">
                        {item.title}
                     </h3>
                     <p className="text-[8px] md:text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] mb-2 md:mb-4 group-hover:text-gray-400 transition-colors">
                        {item.subtitle}
                     </p>
                     <div className="h-[1px] w-full bg-white/10 mb-2 md:mb-4 group-hover:bg-accent/20 transition-colors"></div>
                     <p className="text-gray-400 text-[10px] md:text-sm font-light leading-tight">
                        {item.desc}
                     </p>
                  </div>

                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 group-hover:opacity-40 pointer-events-none transition-opacity z-0"></div>

                </SpotlightCard>
              </TiltCard>
            </motion.div>
          </Suckable>
        ))}
      </div>

    </Section>
  );
};

export default Fabrication;
