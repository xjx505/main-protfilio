
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { X, ArrowUpRight, Archive, FileText, ShieldCheck, Car, Cpu, Bot, Zap, Maximize2, Minimize2, Minus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RevealText } from './ui/RevealText';
import TiltCard from './ui/TiltCard';
import SpotlightCard from './ui/SpotlightCard';
import Suckable from './ui/Suckable';
import { useGuidance } from '../contexts/GuidanceContext';
import { SteppedImage } from './ui/SteppedImage';

const CarDriveBy = () => (
  <div className="absolute bottom-4 left-0 w-full h-12 overflow-hidden pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <motion.div
      initial={{ x: '-20%' }}
      animate={{ x: '120%' }}
      transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, ease: "linear" }}
      className="text-accent flex items-center"
    >
      <Car size={48} className="drop-shadow-[0_0_10px_rgba(var(--color-accent-rgb)/0.8)]" />
      <div className="w-24 h-[2px] bg-gradient-to-r from-accent to-transparent ml-[-10px] opacity-50 blur-[1px]"></div>
    </motion.div>
  </div>
);

const PaperScanner = () => (
  <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
    <div className="relative w-full h-full">
        <motion.div
        initial={{ top: '0%' }}
        animate={{ top: '100%' }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-0 right-0 h-[2px] bg-accent/80 shadow-[0_0_15px_currentColor]"
        >
            <div className="absolute right-2 -top-6 bg-accent/90 text-black text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                SCANNING
            </div>
        </motion.div>
    </div>
  </div>
);

const UsbInjection = () => (
  <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
    <div className="h-8 w-4 border-2 border-white/50 border-r-0 rounded-l-sm bg-black/50"></div>
    <motion.div
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1, ease: "circOut" }}
      className="flex items-center"
    >
      <div className="w-4 h-6 bg-gray-300 border border-gray-500 flex flex-col justify-center gap-[2px] px-[2px]">
         <div className="w-full h-[2px] bg-black/20"></div>
         <div className="w-full h-[2px] bg-black/20"></div>
      </div>
      <div className="w-10 h-8 bg-accent rounded-r-sm border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(var(--color-accent-rgb)/0.5)]">
         <div className="text-[8px] font-bold text-black rotate-90">USB</div>
      </div>
    </motion.div>
    <div className="absolute -bottom-4 right-0 text-accent font-mono text-[9px] whitespace-nowrap">
       Injecting Payload...
    </div>
  </div>
);

const RobotWalk = () => (
  <div className="absolute top-4 right-4 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
     <motion.div
        className="text-accent bg-black/80 p-2 rounded-full border border-accent/50 shadow-[0_0_15px_rgba(var(--color-accent-rgb)/0.3)]"
        animate={{ 
            rotate: [0, 15, -15, 0],
            y: [0, -5, 0]
        }}
        transition={{ duration: 0.5, repeat: Infinity }}
     >
        <Bot size={32} />
     </motion.div>
     <div className="mt-1 text-right text-[9px] font-mono text-accent font-bold">VISUAL_SENSOR: ON</div>
  </div>
);

const ZombieGlitch = () => (
  <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
     <div className="relative">
        <motion.div 
            animate={{ 
                x: [0, -2, 2, 0],
                opacity: [1, 0.8, 1]
            }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 2 }}
            className="text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]"
        >
            <Zap size={64} fill="currentColor" />
        </motion.div>
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-black/80 px-2 py-1 rounded border border-green-500/50 text-[10px] font-mono text-green-500 whitespace-nowrap">
            SYSTEM_REVIVED
        </div>
     </div>
     <motion.div
        className="absolute inset-0 bg-green-500/10 mix-blend-color-dodge"
        animate={{ opacity: [0, 0.2, 0, 0.1, 0] }}
        transition={{ duration: 0.2, repeat: Infinity, repeatDelay: Math.random() * 2 }}
     />
  </div>
);

const PortfolioFrame = () => (
  <div className="absolute inset-4 border-2 border-white/10 rounded-lg z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono text-gray-400 flex items-center gap-2">
        <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
        VIEWPORT
      </div>
      <div className="absolute top-[-1px] left-[-1px] w-4 h-4 border-t-2 border-l-2 border-accent"></div>
      <div className="absolute top-[-1px] right-[-1px] w-4 h-4 border-t-2 border-r-2 border-accent"></div>
      <div className="absolute bottom-[-1px] left-[-1px] w-4 h-4 border-b-2 border-l-2 border-accent"></div>
      <div className="absolute bottom-[-1px] right-[-1px] w-4 h-4 border-b-2 border-r-2 border-accent"></div>
  </div>
);

const ProjectVisual: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'self-driving': return <CarDriveBy />;
    case 'av-research': return <PaperScanner />;
    case 'rubber-ducky': return <UsbInjection />;
    case 'scrap-robot': return <RobotWalk />;
    case 'zombie-pc': return <ZombieGlitch />;
    case 'portfolio': return <PortfolioFrame />;
    default: return null;
  }
};

const MinimalProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => (
    <button 
        onClick={onClick}
        // STACKED VERTICALLY: w-full on mobile
        // 30% Smaller height via h-32 instead of aspect-video
        className="w-full bg-card border border-white/10 rounded-xl overflow-hidden hover:border-accent/50 transition-colors text-left group relative flex flex-row items-center h-32"
    >
        {/* Force Aspect Ratio and Visibility */}
        <div className="w-[40%] h-full bg-[#151515] relative overflow-hidden flex-shrink-0">
            <SteppedImage 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block" 
            />
            
            {/* Hover Action Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-[2px]">
                <div className="bg-accent text-black p-2 rounded-full font-bold shadow-lg">
                    <ArrowRight size={14} />
                </div>
            </div>
        </div>
        
        {/* Reduced padding p-3 */}
        <div className="p-3 flex flex-col gap-1 flex-grow h-full justify-center">
            <div className="flex justify-between items-start">
                <h3 className="text-white font-bold text-sm leading-tight line-clamp-2">{project.title}</h3>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-accent transition-colors flex-shrink-0 ml-2" />
            </div>
            
            <p className="text-accent text-[9px] font-mono uppercase tracking-widest">{project.category}</p>
            
            <div className="flex flex-wrap gap-1 mt-1">
                {project.tags.slice(0, 2).map(t => (
                    <span key={t} className="text-[8px] bg-white/5 px-2 py-0.5 rounded text-gray-400 border border-white/10">
                        {t}
                    </span>
                ))}
            </div>
        </div>
    </button>
);

const InteractiveProjectList: React.FC<{ onSelect: (p: Project) => void }> = ({ onSelect }) => {
    return (
        <div className="w-full pb-12 pt-4 pointer-events-auto">
            {/* VERTICAL STACK ON MOBILE */}
            <div className="flex flex-col gap-3 md:hidden px-4">
                {PROJECTS.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <MinimalProjectCard 
                            project={project} 
                            onClick={() => onSelect(project)} 
                        />
                    </motion.div>
                ))}
            </div>

            {/* KEEP HORIZONTAL RAIL FOR DESKTOP */}
            <div className="hidden md:flex overflow-x-auto gap-8 min-w-max px-12 pb-8 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
               {PROJECTS.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <button 
                            onClick={() => onSelect(project)}
                            className="flex-shrink-0 w-[380px] bg-card border border-white/10 rounded-xl overflow-hidden hover:border-accent/50 transition-colors text-left group relative"
                        >
                            <div className="w-full aspect-video bg-[#151515] relative overflow-hidden">
                                <SteppedImage src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-5 flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-white font-bold text-xl leading-tight">{project.title}</h3>
                                    <ArrowUpRight size={18} className="text-white/30 group-hover:text-accent transition-colors" />
                                </div>
                                <p className="text-accent text-xs font-mono uppercase tracking-widest">{project.category}</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {project.tags.slice(0, 3).map(t => (
                                        <span key={t} className="text-[10px] bg-white/5 px-2 py-1 rounded text-gray-300 border border-white/10">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </button>
                    </motion.div>
               ))}
            </div>
        </div>
    );
};

const Portfolio: React.FC = () => {
  const { viewMode } = useGuidance();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isExpanded && !selectedProject) return;

    const timer = setTimeout(() => {
        const activeModal = document.querySelector('[role="dialog"]');
        if (activeModal instanceof HTMLElement) {
            activeModal.focus();
        }
    }, 100);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProject) setSelectedProject(null);
        else setIsExpanded(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isExpanded, selectedProject]);

  return (
    <div id="works" className="relative z-10 w-full max-w-[95vw] 2xl:max-w-[1800px] mx-auto px-0 md:px-12 lg:px-24 pt-12 md:pt-24 pb-20 pointer-events-none">
      
      <div className="mb-6 md:mb-16 px-4 md:px-4 text-center md:text-left">
        <Suckable className="pointer-events-auto inline-block">
          <RevealText>
            <h2 className="font-display text-2xl md:text-7xl 2xl:text-9xl font-bold text-white leading-none">
              <span className="select-text cursor-pointer inline-block">SELECTED</span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white select-text cursor-pointer inline-block">WORKS</span>
            </h2>
          </RevealText>
        </Suckable>
      </div>

      {viewMode === 'minimal' ? (
          // MINIMAL MODE: Interactive List (Stacked on mobile, Rail on desktop)
          <InteractiveProjectList onSelect={setSelectedProject} />
      ) : (
          // STANDARD MODE: Vault Button
          <AnimatePresence mode="wait">
            {!isExpanded && (
            <Suckable key="collapsed" className="relative z-20 w-full flex justify-center px-4">
                <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                // IMPORTANT: Load earlier to avoid glitchy pop-in
                viewport={{ once: true, margin: "600px" }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className="relative max-w-3xl w-full"
                >
                <button
                    type="button"
                    onClick={() => setIsExpanded(true)}
                    aria-label="Access classified project archives"
                    className="group relative cursor-pointer pointer-events-auto w-full text-left appearance-none bg-transparent border-none p-0 focus:outline-none cursor-target"
                    data-guidance-target="proj-vault-btn"
                >
                    <TiltCard className="w-full">
                    <SpotlightCard className="w-full bg-card/80 border border-white/10 rounded-2xl p-8 md:p-16 flex flex-col items-center justify-center gap-6 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
                        <motion.div 
                        whileHover={{ rotate: [0, -10, 10, -5, 5, 0] }}
                        transition={{ duration: 0.5 }}
                        className="w-16 h-16 md:w-20 md:h-20 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center text-accent mb-2 relative"
                        >
                        <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full"></div>
                        <Archive size={32} className="relative z-10 md:w-[40px] md:h-[40px]" />
                        </motion.div>
                        <div>
                        <h3 className="text-xl md:text-4xl 2xl:text-5xl font-display font-bold text-white tracking-tight group-hover:text-accent transition-colors">
                            <span className="select-text cursor-pointer inline-block mr-2">PROJECT</span>
                            <span className="select-text cursor-pointer inline-block">ARCHIVES</span>
                        </h3>
                        <p className="text-gray-300 font-mono text-xs md:text-sm 2xl:text-base mt-2 uppercase tracking-widest flex items-center justify-center gap-2">
                            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                            <span className="select-text cursor-pointer">{PROJECTS.length}</span>
                            <span className="select-text cursor-pointer">Classified</span>
                            <span className="select-text cursor-pointer">Projects</span>
                            <span className="select-text cursor-pointer">Found</span>
                        </p>
                        </div>
                        <div className="mt-4 px-6 py-2 md:px-8 md:py-3 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm 2xl:text-base font-bold text-white uppercase tracking-widest group-hover:bg-accent group-hover:text-black transition-all duration-300 flex items-center gap-3">
                        <FileText size={16} />
                        Access Vault
                        </div>
                    </SpotlightCard>
                    </TiltCard>
                </button>
                </motion.div>
            </Suckable>
            )}
        </AnimatePresence>
      )}

      {/* STANDARD VAULT MODAL */}
      {mounted && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isExpanded && (
            <div 
              className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-8 pointer-events-auto"
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-modal-title"
              ref={modalRef}
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/95 backdrop-blur-lg"
                onClick={() => setIsExpanded(false)}
              />

              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} 
                className="relative w-full h-full md:max-w-7xl md:h-[85vh] 2xl:max-w-[1600px] bg-dark border border-white/10 rounded-none md:rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
              >
                <div className="flex-none p-4 border-b border-white/10 flex justify-between items-center bg-card z-20 select-none">
                   <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 group">
                          <button onClick={() => setIsExpanded(false)} data-guidance-target="vault-close-btn" aria-label="Close project archives" className="w-3 h-3 rounded-full bg-[#FF5F56] flex items-center justify-center text-black/50 hover:text-black/80 transition-colors"><X size={8} className="opacity-0 group-hover:opacity-100" /></button>
                          <button aria-label="Minimize" className="w-3 h-3 rounded-full bg-[#FFBD2E] flex items-center justify-center text-black/50 hover:text-black/80 transition-colors"><Minus size={8} className="opacity-0 group-hover:opacity-100" /></button>
                          <button aria-label="Maximize" className="w-3 h-3 rounded-full bg-[#27C93F] flex items-center justify-center text-black/50 hover:text-black/80 transition-colors"><Maximize2 size={8} className="opacity-0 group-hover:opacity-100" /></button>
                      </div>
                      
                      <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-gray-400 tracking-wider">
                         <span className="text-accent">ROOT</span>
                         <span>/</span>
                         <span>PROJECTS</span>
                         <span>/</span>
                         <span className="text-white font-bold">ARCHIVE</span>
                      </div>
                   </div>

                   <p className="text-green-500 text-xs font-mono tracking-widest flex items-center gap-2">
                        <ShieldCheck size={12} /> SECURE
                   </p>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-12 scrollbar-thin scrollbar-track-black scrollbar-thumb-white/20 bg-dark">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16 pb-20">
                    {PROJECTS.map((project, index) => (
                      <button 
                        key={project.id} 
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View details for ${project.title}`}
                        className="text-left w-full focus:outline-none focus:ring-2 focus:ring-accent rounded-2xl group pointer-events-auto"
                        data-guidance-target={`proj-${project.id}`}
                      >
                        <motion.div 
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="h-full"
                        >
                          <TiltCard className="h-full">
                            <SpotlightCard className="h-full rounded-xl p-4 md:p-6 bg-card border border-white/10" spotlightColor="rgba(var(--color-accent-rgb)/0.15)">
                              
                              <div className="flex items-center gap-2 mb-3 md:mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                 <div className="flex gap-1.5">
                                    <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#FF5F56] transition-colors"></div>
                                    <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#FFBD2E] transition-colors"></div>
                                    <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#27C93F] transition-colors"></div>
                                 </div>
                                 <div className="text-[8px] font-mono text-gray-400 ml-2 truncate">
                                    {project.id}.exe
                                 </div>
                              </div>

                              <div className="relative aspect-video md:aspect-[4/3] overflow-hidden rounded-lg mb-4 md:mb-6 bg-[#151515] border border-white/10 group-hover:border-accent/50 transition-colors duration-500">
                                <SteppedImage 
                                  src={project.image} 
                                  alt={`Abedalraheem Alagha - Project: ${project.title}`}
                                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                  style={{ aspectRatio: '800/600' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                <ProjectVisual id={project.id} />
                                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-white/10 px-2 py-1 rounded text-[9px] font-mono text-accent uppercase tracking-widest shadow-lg">
                                    {project.category}
                                </div>
                              </div>

                              <div className="flex justify-between items-end gap-2 md:gap-4">
                                <div className="min-w-0">
                                  <h3 className="text-xl md:text-2xl 2xl:text-3xl font-display font-bold text-white mb-2 group-hover:text-accent transition-colors truncate">{project.title}</h3>
                                  <div className="flex flex-wrap gap-2">
                                     {project.tags.slice(0, 2).map(tag => (
                                        <span key={tag} className="text-[10px] 2xl:text-xs font-mono text-gray-300 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                            {tag}
                                        </span>
                                     ))}
                                  </div>
                                </div>
                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent group-hover:text-dark transition-all duration-300 group-hover:rotate-45 shrink-0">
                                  <ArrowUpRight size={16} className="md:w-[20px] md:h-[20px]" />
                                </div>
                              </div>
                            </SpotlightCard>
                          </TiltCard>
                        </motion.div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
      
      {selectedProject && mounted && createPortal(
          <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 pointer-events-auto" role="dialog" aria-modal="true">
              <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setSelectedProject(null)}></div>
              <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative w-full max-w-2xl bg-card border border-accent/20 rounded-2xl p-0 shadow-2xl z-20 overflow-hidden flex flex-col max-h-[90vh]"
              >
                  <div className="relative w-full aspect-video bg-black flex-shrink-0">
                      <SteppedImage 
                        src={selectedProject.image} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
                      <button 
                        onClick={() => setSelectedProject(null)}
                        className="absolute top-4 right-4 text-white/70 hover:text-white bg-black/50 p-2 rounded-full backdrop-blur-sm transition-colors"
                        data-guidance-target="proj-close-btn"
                      >
                          <X size={20} />
                      </button>
                  </div>

                  <div className="p-6 md:p-8 overflow-y-auto bg-card">
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2 leading-none">{selectedProject.title}</h2>
                    <p className="text-accent font-mono text-sm mb-6 uppercase tracking-widest">{selectedProject.category}</p>
                    
                    <p className="text-gray-300 leading-relaxed mb-8 text-sm md:text-base">
                        {selectedProject.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                        {selectedProject.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-gray-400">
                                {tag}
                            </span>
                        ))}
                    </div>
                    
                    {selectedProject.link && (
                        <a 
                            href={selectedProject.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-accent text-black px-6 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-colors text-sm"
                        >
                            View Project <ArrowUpRight size={16} />
                        </a>
                    )}
                  </div>
              </motion.div>
          </div>,
          document.body
      )}
    </div>
  );
};

export default Portfolio;
