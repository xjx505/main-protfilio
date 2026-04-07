
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LayoutTemplate, Palette, EyeOff, Monitor, Smartphone, Eye } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useGuidance } from '../contexts/GuidanceContext';
import { THEMES } from '../constants/themes';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { currentTheme, setThemeId } = useTheme();
  const { viewMode, setViewMode, isRobotHidden, toggleRobotHidden } = useGuidance();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
              <h2 className="text-white font-display font-bold tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                SYSTEM CONFIG
              </h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-8">
              
              {/* View Mode */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono uppercase tracking-widest">
                  <LayoutTemplate size={12} className="text-accent" /> Interface Protocol
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setViewMode('standard')}
                    className={`p-3 rounded-lg border flex flex-col items-center gap-2 transition-all ${
                      viewMode === 'standard' 
                        ? 'bg-accent/10 border-accent text-white shadow-[0_0_15px_rgba(var(--color-accent-rgb)/0.2)]' 
                        : 'bg-black/20 border-white/10 text-gray-500 hover:border-white/30 hover:bg-white/5'
                    }`}
                  >
                    <Monitor size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">Standard</span>
                    <span className="text-[9px] text-gray-500 font-mono">Immersive 3D</span>
                  </button>
                  <button
                    onClick={() => setViewMode('minimal')}
                    className={`p-3 rounded-lg border flex flex-col items-center gap-2 transition-all ${
                      viewMode === 'minimal' 
                        ? 'bg-accent/10 border-accent text-white shadow-[0_0_15px_rgba(var(--color-accent-rgb)/0.2)]' 
                        : 'bg-black/20 border-white/10 text-gray-500 hover:border-white/30 hover:bg-white/5'
                    }`}
                  >
                    <Smartphone size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">Minimal</span>
                    <span className="text-[9px] text-gray-500 font-mono">Clean / Fast</span>
                  </button>
                </div>
              </div>

              {/* Theme */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono uppercase tracking-widest">
                  <Palette size={12} className="text-accent" /> Color Palette
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setThemeId(theme.id)}
                      className={`relative h-12 rounded-lg border overflow-hidden transition-all group ${
                        currentTheme.id === theme.id 
                          ? 'border-white ring-1 ring-white/50 scale-105 z-10 shadow-lg' 
                          : 'border-white/10 hover:border-white/30 hover:scale-105'
                      }`}
                      title={theme.name}
                    >
                      <div className="absolute inset-0 flex">
                        <div className="w-1/2 h-full" style={{ backgroundColor: theme.colors.bg }} />
                        <div className="w-1/2 h-full" style={{ backgroundColor: theme.colors.accent }} />
                      </div>
                      <span className={`
                        absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity text-[9px] font-bold text-white uppercase text-center leading-tight p-1
                        ${currentTheme.id === theme.id ? 'opacity-100 bg-black/40' : ''}
                      `}>
                        {theme.name}
                      </span>
                      {theme.id === '3d-immersive' && (
                        <div className="absolute bottom-1 right-1 px-1 bg-accent text-dark text-[7px] font-black rounded-sm shadow-sm z-20">3D</div>
                      )}
                      {currentTheme.id === theme.id && (
                        <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-white rounded-full shadow-lg z-20" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extras */}
              <div className="pt-4 border-t border-white/5">
                <button
                  onClick={toggleRobotHidden}
                  className="flex items-center justify-between w-full p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group"
                >
                  <span className="text-xs text-gray-300 font-medium font-mono uppercase tracking-wider group-hover:text-white transition-colors">AI Assistant Visibility</span>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-colors ${isRobotHidden ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'}`}>
                    {isRobotHidden ? <EyeOff size={10} /> : <Eye size={10} />}
                    {isRobotHidden ? 'Hidden' : 'Active'}
                  </div>
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default SettingsModal;
