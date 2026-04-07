
import React, { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Suckable from './ui/Suckable';
import { useEasterEgg } from '../contexts/EasterEggContext';
import SettingsModal from './SettingsModal';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { unlockAchievement } = useEasterEgg();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Easter Egg: Gravity Fall
  const [isFalling, setIsFalling] = useState(false);

  const navLinks = [
    { name: 'Intro', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/about' },
    { name: 'Journey', href: '/achievements' },
    { name: 'Works', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // We let react-router handle the navigation natively via the Link component.
    // We just need to close the mobile menu.
    setIsOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
      // If pressing CMD/CTRL + Click, trigger gravity fall
      if (e.metaKey || e.ctrlKey || e.shiftKey) {
          e.preventDefault();
          setIsFalling(true);
          unlockAchievement('Gravity Fail');
          setTimeout(() => setIsFalling(false), 3000); // Reset after 3s
      } else {
          setIsOpen(false);
      }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none w-full">
        
        {/* LEFT GROUP: LOGO + NAV */}
        <div className="flex items-center gap-6 pointer-events-auto">
            
            {/* LOGO PILL */}
            <Suckable>
                <motion.div 
                onClick={handleLogoClick}
                aria-label="Back to top"
                className="flex items-center justify-center w-[50px] h-[50px] bg-card rounded-full border border-white/10 overflow-hidden relative group shadow-xl cursor-pointer"
                animate={isFalling ? { y: 1000, rotate: 180, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
                transition={isFalling ? { duration: 1, ease: "easeIn" } : { duration: 0.5 }}
                >
                <Link to="/" className="w-full h-full flex items-center justify-center">
                  <span className="relative z-10 font-display font-bold text-white text-xs tracking-tighter group-hover:rotate-[360deg] transition-transform duration-500 block">
                      ABED.
                  </span>
                  <span className="absolute inset-0 border-2 border-accent rounded-full scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></span>
                </Link>
                </motion.div>
            </Suckable>

            {/* DESKTOP NAV - NOW LEFT ALIGNED NEXT TO LOGO */}
            <nav className="hidden md:flex bg-card rounded-full px-2 py-1 border border-white/10 items-center h-[50px] shadow-2xl">
                <ul className="flex items-center gap-1 h-full">
                    {navLinks.map((link) => (
                    <li key={link.name} className="h-full">
                        <Suckable className="h-full">
                        <Link
                            to={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            aria-label={`Navigate to ${link.name}`}
                            className="relative block h-full px-5 flex items-center justify-center rounded-full overflow-hidden group cursor-pointer"
                            data-guidance-target={`nav-${link.name.toLowerCase()}`}
                        >
                            <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full scale-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[3.5] origin-bottom z-0"></span>

                            <div className="relative z-10 overflow-hidden h-[20px] flex flex-col items-center justify-start">
                                <span className="text-sm font-medium uppercase tracking-widest text-white transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[200%] block">
                                    {link.name}
                                </span>
                                
                                <span className="absolute top-0 left-0 w-full text-center text-sm font-bold uppercase tracking-widest text-black translate-y-[200%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 block">
                                    {link.name}
                                </span>
                            </div>
                        </Link>
                        </Suckable>
                    </li>
                    ))}
                </ul>
            </nav>
        </div>

        {/* RIGHT SIDE CONTROLS - Increased gap for mobile touch targets */}
        <div className="flex items-center gap-5 md:gap-4 pointer-events-auto">
            {/* SETTINGS BUTTON */}
            <Suckable>
                <button
                    onClick={() => setIsSettingsOpen(true)}
                    aria-label="Open Settings"
                    className="w-[50px] h-[50px] bg-card rounded-full border border-white/10 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-all duration-300 group shadow-xl"
                >
                    <Settings size={20} className="group-hover:rotate-90 transition-transform duration-500" />
                </button>
            </Suckable>

            {/* MOBILE MENU TOGGLE */}
            <div className="md:hidden">
                <Suckable>
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        className="w-[50px] h-[50px] bg-card rounded-full border border-white/10 flex flex-col items-center justify-center gap-1.5 group overflow-hidden relative shadow-xl"
                    >
                        <span className="absolute inset-0 bg-white scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom"></span>
                        <span className={`w-5 h-0.5 bg-white group-hover:bg-black transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`w-5 h-0.5 bg-white group-hover:bg-black transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`w-5 h-0.5 bg-white group-hover:bg-black transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </Suckable>
            </div>
        </div>

      </header>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scaleY: 0.9 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -20, scaleY: 0.9 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-24 left-6 right-6 z-40 bg-card border border-white/10 rounded-3xl p-2 shadow-2xl pointer-events-auto origin-top md:hidden max-h-[calc(100vh-120px)] overflow-y-auto"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.href}
                    onClick={(e) => handleNavClick(e as any, link.href)}
                    className="block px-6 py-4 rounded-2xl text-white font-display font-bold text-lg hover:bg-white hover:text-black transition-colors uppercase tracking-wider"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SETTINGS MODAL */}
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
};

export default Navbar;
