
import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { LayoutTemplate, ArrowRight, Monitor } from 'lucide-react';

interface StyleSuggestionProps {
  position: 'top' | 'bottom';
}

const StyleSuggestion: React.FC<StyleSuggestionProps> = ({ position }) => {
  const { setThemeId, currentTheme } = useTheme();

  const isWindows = currentTheme.id === 'windows-os';

  const handleSwitchTheme = () => {
    // If windows, switch back to default, else switch to windows
    const targetTheme = isWindows ? 'default' : 'windows-os';
    
    // Set theme first (saves to localStorage)
    setThemeId(targetTheme);
    
    // Scroll to top just in case
    window.scrollTo(0, 0);
    
    // Reload the page
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  // Don't show top suggestion if already in Windows mode
  if (isWindows && position === 'top') return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: position === 'top' ? -20 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      className={`w-full flex justify-center p-8 z-20 relative ${position === 'top' ? 'mt-20' : 'mb-20'}`}
    >
      <div className="max-w-2xl w-full bg-card/40 backdrop-blur-md border border-accent/20 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl overflow-hidden group">
        {/* Background Glow */}
        <div className="absolute -right-20 -top-20 w-40 h-40 bg-accent/10 blur-[80px] rounded-full group-hover:bg-accent/20 transition-all duration-700"></div>
        
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
            <LayoutTemplate size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              {isWindows 
                ? "Back to the Future?" 
                : (position === 'top' ? "Explore New Styles" : "Want more styles?")}
            </h3>
            <p className="text-sm text-gray-400">
              {isWindows 
                ? "Switch back to the Cyber Gold theme or check settings for more." 
                : (position === 'top' 
                    ? "Try the classic Windows OS theme for a nostalgic experience." 
                    : "Add new styles to see other perspectives of this portfolio.")}
            </p>
          </div>
        </div>

        <button 
          onClick={handleSwitchTheme}
          className="flex items-center gap-2 px-6 py-3 bg-accent text-black font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--color-accent-rgb),0.3)] whitespace-nowrap"
        >
          <Monitor size={18} />
          <span>{isWindows ? "Switch to Cyber Gold" : "Try Windows Style"}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default StyleSuggestion;
