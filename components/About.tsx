
import React, { useState, useEffect } from 'react';
import Section from './ui/Section';
import { RevealText } from './ui/RevealText';
import InteractiveTerminal from './terminal/InteractiveTerminal';
import IdentityPanel from './ui/IdentityPanel';
import Suckable from './ui/Suckable';
import { useEasterEgg } from '../contexts/EasterEggContext';
import { Download, Terminal as TerminalIcon, Cpu, Cloud, FileCode, ArrowDown } from 'lucide-react';
import { useGuidance } from '../contexts/GuidanceContext';
import { useTheme } from '../contexts/ThemeContext';
import { SteppedImage } from './ui/SteppedImage';

interface AboutProps {
  onTriggerBlackHole?: () => void;
}

const About: React.FC<AboutProps> = ({ onTriggerBlackHole }) => {
  const { viewMode } = useGuidance();
  const { currentTheme } = useTheme();
  
  // Specific Image for Pink Theme (Hello Kitty style)
  const pinkImg = "https://images.weserv.nl/?url=https://i.ibb.co/PGnBZmJ9/Gemini-Generated-Image-o6eiwco6eiwco6ei.png&w=800&output=webp&q=80";
  
  // Original Professional Image for ALL other themes
  const standardImg = "https://images.weserv.nl/?url=https://i.ibb.co/cM6pdmD/meimage-profisnal.png&w=800&output=webp&q=80";

  const [imgSrc, setImgSrc] = useState(standardImg);
  const [clickCount, setClickCount] = useState(0);
  const { triggerGlitch, unlockAchievement } = useEasterEgg();

  useEffect(() => {
    // Switch image based on theme
    const targetSrc = currentTheme.id === 'rose-glitch' ? pinkImg : standardImg;
    setImgSrc(targetSrc);
  }, [currentTheme.id]);

  const handleImageClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount >= 4) {
      // triggerGlitch(); // Removed to make site less glitchy
      unlockAchievement('Glitch in the Matrix');
      setClickCount(0);
    }
  };

  return (
    <Section id="about" className="relative z-10 py-12 md:py-24">
      
      <div className="max-w-4xl mx-auto text-center mb-8 md:mb-10">
        <Suckable>
          <RevealText>
            <h2 className="text-2xl md:text-6xl lg:text-7xl font-display font-medium text-white leading-tight">
              I <span className="text-accent">Build</span> Reality from <span className="text-white">Scrap</span>.
            </h2>
          </RevealText>
        </Suckable>
      </div>

      {/* TIGHTER GRID: Reduced gap-6 to gap-4/gap-2 to bring image closer to text as requested */}
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-0 items-end w-full mb-8">
        
        {/* LEFT COLUMN: Text & Terminal */}
        <div className="flex flex-col gap-4 md:gap-6 relative z-20 order-2 lg:order-1 w-full lg:pr-8">
          
          {/* Bio Text */}
          <div className="relative border-l-2 border-accent/20 pl-4 md:pl-8 space-y-4 text-left">
            <Suckable>
              <RevealText delay={0.1}>
                <p className="text-sm md:text-xl text-white font-display font-medium leading-relaxed">
                  I’m Abedalraheem Alagha (عبد الرحيم), a 17.5-year-old Information Technology student at the University of Doha for Science and Technology.
                </p>
              </RevealText>
            </Suckable>
            
            {viewMode === 'minimal' ? (
                // MINIMAL TEXT
                <Suckable>
                    <RevealText delay={0.2}>
                        <div className="space-y-4">
                            <p className="text-gray-300 text-xs md:text-base font-light leading-relaxed">
                                Originally from Gaza, based in Qatar. I specialize in Robotics, Embedded Systems, and Creative Fabrication.
                            </p>
                            <div className="flex items-center gap-3 text-xs md:text-sm font-mono text-accent bg-accent/5 p-3 rounded border border-accent/10 w-fit">
                                <TerminalIcon size={14} />
                                <span>SYSTEM_STATUS: ONLINE // READY_TO_WORK</span>
                            </div>
                        </div>
                    </RevealText>
                </Suckable>
            ) : (
                // STANDARD TEXT
                <>
                    <Suckable>
                    <RevealText delay={0.2}>
                        <p className="text-gray-300 text-xs md:text-base font-light leading-relaxed">
                        I’m originally from Gaza, Palestine, and currently living in Qatar. I enjoy making art, especially origami and assemblage art, and I’m passionate about coding. I’m mostly into the hacking and problem-solving side of programming, but I also like building websites and working with mini computers and single-board systems (like Arduino and ESP32).
                        </p>
                    </RevealText>
                    </Suckable>
                    <Suckable>
                    <RevealText delay={0.3}>
                        <p className="text-gray-300 text-xs md:text-base font-light leading-relaxed">
                        I’m driven by curiosity and learning new skills, combining critical thinking inspired by my dad, creativity from working with electronic scrap, and hands-on computer experience gained through hackathons and personal projects.
                        </p>
                    </RevealText>
                    </Suckable>
                                        <div className="sr-only">
                        Note: My name is natively written in Arabic as عبد الرحيم, and depending on the platform, you might also see it transliterated as Abedaraheem, Abdul Rahim, Abdulrahim, Abdul Raheem, Abdulraheem, Abdel Rahim, Abdelrahim, Abdur Rahim, Abdurrahim, Abd al-Rahim, Abd Al Rahim, and other variations of Alagha.
                    </div>
                </>
            )}

            <Suckable>
              <RevealText delay={0.4}>
                <div className="pt-4 md:pt-6 pb-2">
                  {/* COMPLETELY REDESIGNED 'CYBER-KEY' BUTTON */}
                  <a 
                    href="/cv.html" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex ml-2" 
                    data-guidance-target="about-cv-download"
                  >
                    {/* Background Plate with Angled Cut */}
                    <div className="absolute inset-0 bg-[#111] transform skew-x-[-15deg] border-2 border-white/20 group-hover:border-accent group-hover:bg-accent transition-all duration-300 shadow-[0_0_0_rgba(0,0,0,0)] group-hover:shadow-[0_0_20px_rgba(var(--color-accent-rgb),0.4)]"></div>
                    
                    {/* Inner Container - Increased Padding to px-10 to fix cutting */}
                    <div className="relative flex items-center h-10 md:h-14 px-6 md:px-10 transform skew-x-[-15deg] overflow-hidden bg-black/50 group-hover:bg-transparent transition-colors">
                        
                        {/* Icon Block */}
                        <div className="flex flex-col items-center justify-center mr-4 pr-4 border-r border-white/20 group-hover:border-black/50 transition-colors transform skew-x-[15deg]">
                            <Download size={20} className="text-white group-hover:text-black transition-colors" />
                        </div>

                        {/* Text Block */}
                        <div className="flex flex-col transform skew-x-[15deg]">
                            <span className="font-display font-black text-sm md:text-lg tracking-widest text-white group-hover:text-black transition-colors uppercase leading-none whitespace-nowrap">
                                DOWNLOAD CV
                            </span>
                            <span className="font-mono text-[8px] md:text-[9px] font-bold text-gray-400 group-hover:opacity-70 transition-opacity tracking-[0.2em] mt-1 flex items-center gap-2">
                                HOSTED_ON_CLOUD <ArrowDown size={10} className="animate-bounce" />
                            </span>
                        </div>

                        {/* Decorative scan line */}
                        <div className="absolute top-0 -left-full w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform skew-x-[15deg] group-hover:animate-[shine_1s_infinite] pointer-events-none"></div>
                    </div>
                  </a>
                </div>
              </RevealText>
            </Suckable>
          </div>

          {/* TERMINAL - ONLY SHOW IN STANDARD MODE */}
          {viewMode !== 'minimal' && (
            <Suckable className="w-full">
               <InteractiveTerminal onTriggerBlackHole={onTriggerBlackHole} />
            </Suckable>
          )}

        </div>

        {/* RIGHT COLUMN: Profile Picture - REFINED */}
        <div className="relative z-10 order-1 lg:order-2 w-full flex flex-col justify-end items-center lg:items-start pl-0 h-full pb-0">
             {/* REDUCED WIDTH ON MOBILE: max-w-[180px] */}
             <Suckable className="w-full max-w-[180px] lg:max-w-[400px] relative">
                <div 
                    onClick={handleImageClick}
                    className="relative w-full group cursor-pointer"
                    data-guidance-target="profile-image"
                >
                    {/* 
                       IMAGE CONTAINER:
                       - Standard rounded-2xl to avoid any weird cropping shapes.
                       - h-auto ensures natural height.
                    */}
                    <div className="relative w-full rounded-2xl overflow-hidden">
                        <SteppedImage 
                            src={imgSrc} 
                            alt="Abedalraheem Alagha" 
                            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 block ${currentTheme.id === 'windows-os' ? 'pixelated-image' : ''}`}
                        />
                        
                        {/* 
                            GRADIENT FADE (Bottom only):
                            - Provides contrast for the text.
                            - Added accent tint for "more color".
                        */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 right-0 h-16 md:h-20 bg-gradient-to-t from-accent/20 to-transparent z-10 pointer-events-none mix-blend-overlay"></div>

                        {/* 
                            TECH HUD BRACKET (Minimal Corners):
                            - Removed full side borders.
                            - Only bottom corners and faint bottom line.
                        */}
                        <div className="absolute bottom-0 left-0 right-0 h-full z-20 pointer-events-none">
                            {/* Left Corner */}
                            <div className="absolute bottom-0 left-0 w-6 md:w-12 h-6 md:h-12 border-b-2 border-l-2 border-accent rounded-bl-2xl"></div>
                            
                            {/* Right Corner */}
                            <div className="absolute bottom-0 right-0 w-6 md:w-12 h-6 md:h-12 border-b-2 border-r-2 border-accent rounded-br-2xl"></div>
                            
                            {/* Connection Line (Faint) */}
                            <div className="absolute bottom-0 left-6 md:left-12 right-6 md:right-12 h-[1px] bg-accent/30"></div>
                        </div>

                        {/* 
                            FLOATING TECH ELEMENTS (Blended):
                            - Removed background boxes.
                            - Removed 'Core' text.
                            - Added glow effects.
                        */}
                        <div className="absolute bottom-3 left-3 right-3 md:bottom-5 md:left-5 md:right-5 flex justify-between items-end z-30">
                            
                            {/* Left: Status */}
                            <div className="flex flex-col gap-0.5 md:gap-1">
                                <span className="text-accent font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em] opacity-90 drop-shadow-sm">System_ID</span>
                                <span className="text-white font-display font-bold text-base md:text-xl flex items-center gap-2 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                                    ONLINE
                                </span>
                            </div>

                            {/* Right: Icon Only (No Text) */}
                            <div className="flex flex-col items-end">
                                 <Cpu className="text-white drop-shadow-[0_0_15px_rgba(var(--color-accent-rgb),0.6)] group-hover:text-accent transition-colors duration-500" size={20} />
                            </div>
                        </div>
                    </div>
                    
                </div>
             </Suckable>
        </div>
      </div>

      {/* BOTTOM: WIDE UI PANEL - ONLY SHOW IN STANDARD MODE */}
      {viewMode !== 'minimal' && (
        <Suckable className="w-full mt-4 relative z-20">
           <IdentityPanel />
        </Suckable>
      )}

    </Section>
  );
};

export default About;
