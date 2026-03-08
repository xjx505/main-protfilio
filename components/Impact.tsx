
import React from 'react';
import Section from './ui/Section';
import { RevealText } from './ui/RevealText';
import SpotlightCard from './ui/SpotlightCard';
import TiltCard from './ui/TiltCard';
import Suckable from './ui/Suckable';
import { Globe, BookOpen, Users, CheckCircle2, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Impact: React.FC = () => {
  const items = [
    {
      id: 'imp-global',
      title: 'Global Protocol',
      icon: <Globe className="text-accent" size={32} />,
      subtitle: "Adaptability",
      description: "4 Countries. 5 School Systems. 3 Languages. Adaptability is native.",
      tags: ["UK", "Palestine", "Turkey", "Qatar"],
      status: "VERIFIED"
    },
    {
      id: 'imp-research',
      title: 'Research Core',
      icon: <BookOpen className="text-accent" size={32} />,
      subtitle: "QRDI InnoLight",
      description: "Published 28-Page Paper. Pivoted from LiDAR to Vision. Innovation over Grades.",
      tags: ["Autonomous Systems", "Jetson Nano", "Published"],
      status: "PUBLISHED"
    },
    {
      id: 'imp-uplink',
      title: 'Uplink',
      icon: <Users className="text-accent" size={32} />,
      subtitle: "Leadership",
      description: "Head of Science Research. Robotics Mentor (Ages 6-10). Building the next gen.",
      tags: ["Mentorship", "Teaching", "Leadership"],
      status: "ACTIVE"
    }
  ];

  return (
    <Section id="impact" className="py-8 md:py-16 relative z-20">
      
      <div className="mb-8 md:mb-12 flex flex-col md:flex-row items-end justify-between gap-6">
        <div className="text-left">
            <Suckable>
            <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-accent animate-pulse"></span>
                <div className="font-mono text-xs text-accent tracking-widest uppercase">
                    <span className="select-text cursor-pointer">System</span>{' '}
                    <span className="select-text cursor-pointer">Impact</span>
                </div>
            </div>
            </Suckable>
            <Suckable>
            <RevealText>
                <h2 className="font-display text-4xl md:text-8xl font-bold text-white leading-[0.85] tracking-tighter">
                <span className="select-text cursor-pointer inline-block">HUMAN</span>{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white/50 to-accent animate-pulse select-text cursor-pointer inline-block">INTERFACE</span>
                </h2>
            </RevealText>
            </Suckable>
        </div>
        
        <Suckable>
            <div className="font-mono text-xs text-gray-400 text-right uppercase tracking-widest border-r-2 border-accent pr-4 hidden md:block">
                <span className="select-text cursor-pointer block">Beyond Code.</span>
                <span className="select-text cursor-pointer block">Building Reality.</span>
            </div>
        </Suckable>
      </div>

      {/* MOBILE GRID: grid-cols-2. Using special class on last item to center it. */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
        {items.map((item, index) => (
          <Suckable 
            key={index} 
            // SPECIAL LOGIC: If it's the last item (index 2) and we are on mobile (2 cols), center it.
            // col-span-2 makes it full width, then we max-w-1/2 to make it same size as others, and mx-auto to center.
            className={`h-full ${index === 2 ? 'col-span-2 md:col-span-1 w-1/2 md:w-full mx-auto' : ''}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="h-full group"
              data-guidance-target={item.id}
            >
              <TiltCard className="h-full cursor-target">
                {/* Reduced padding on mobile: p-2 */}
                <SpotlightCard className="h-full bg-[#080808] rounded-none border border-white/10 p-2 md:p-6 flex flex-col relative overflow-hidden transition-all duration-300 group-hover:border-accent/50" spotlightColor="rgba(197, 148, 1, 0.2)">
                  
                  {/* Glitch Overlay on Hover */}
                  <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 pointer-events-none mix-blend-overlay transition-opacity duration-100"></div>
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-accent/50 opacity-0 group-hover:opacity-100 group-hover:animate-scanline pointer-events-none"></div>

                  {/* Corner Markers */}
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/30"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/30"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30"></div>

                  <div className="flex justify-between items-start mb-2 md:mb-6 relative z-10">
                     {/* Reduced Icon Container Size */}
                     <div className="w-8 h-8 md:w-12 md:h-12 bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_0_20px_rgba(197,148,1,0.3)]">
                        {React.cloneElement(item.icon as React.ReactElement<any>, { size: 18, className: "md:w-6 md:h-6" })}
                     </div>
                     <div className="flex items-center gap-1 bg-white/5 px-1.5 py-0.5 md:px-2 md:py-1 text-[8px] md:text-[9px] font-mono text-accent border border-accent/20">
                        <Zap size={8} /> <span className="hidden md:inline">{item.status}</span>
                     </div>
                  </div>

                  <h3 className="text-sm md:text-2xl font-display font-bold text-white mb-1 group-hover:translate-x-1 transition-transform">
                    {item.title.split(' ').map((word, i) => (
                        <span key={i} className="select-text cursor-pointer inline-block mr-1 md:mr-2">{word}</span>
                    ))}
                  </h3>
                  <p className="text-accent text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] mb-2 md:mb-4 font-mono group-hover:text-white transition-colors truncate">
                    {item.subtitle}
                  </p>
                  
                  <p className="text-gray-300 text-[9px] md:text-sm leading-tight mb-2 md:mb-6 flex-grow font-light border-l-2 border-white/10 pl-2 md:pl-3 group-hover:border-accent transition-colors select-text cursor-text relative z-20">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1 md:gap-2 mt-auto">
                    {item.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-1.5 py-0.5 md:px-2 md:py-1 bg-black border border-white/10 text-[8px] md:text-[9px] uppercase tracking-wider text-gray-300 font-mono group-hover:border-accent/30 group-hover:text-white select-text">
                        {tag}
                      </span>
                    ))}
                  </div>

                </SpotlightCard>
              </TiltCard>
            </motion.div>
          </Suckable>
        ))}
      </div>

    </Section>
  );
};

export default Impact;
