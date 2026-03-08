
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGuidance } from '../../contexts/GuidanceContext';
import { Bot, Zap } from 'lucide-react';
import Suckable from '../ui/Suckable';

const GuidanceOverlay: React.FC = () => {
  const { isOverlayVisible, enableHelpMode, disableHelpMode } = useGuidance();

  return (
    <AnimatePresence>
      {isOverlayVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
        >
          {/* Backdrop Blur */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

          {/* Dialog */}
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="relative z-10 w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-[0_0_50px_rgba(197,148,1,0.15)] overflow-hidden"
          >
            {/* Artistic Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            <div className="relative z-10 text-center">
              <div className="w-16 h-16 mx-auto bg-black border border-accent/50 rounded-full flex items-center justify-center text-accent mb-6 shadow-[0_0_20px_rgba(197,148,1,0.3)]">
                <Bot size={32} />
              </div>

              <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">
                SYSTEM <span className="text-accent">BOOT</span>
              </h2>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                Welcome to the portfolio. I am the integrated AI Assistant. 
                Would you like me to guide you through the features, or would you prefer to explore solo?
              </p>

              <div className="flex flex-col gap-3">
                <Suckable>
                  <button
                    onClick={enableHelpMode}
                    className="w-full py-4 bg-accent text-black font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 group"
                  >
                    <Bot size={18} />
                    <span>Activate Guidance Mode</span>
                  </button>
                </Suckable>

                <Suckable>
                  <button
                    onClick={disableHelpMode}
                    className="w-full py-4 bg-transparent border border-white/10 text-gray-400 font-bold uppercase tracking-widest rounded-lg hover:bg-white/5 hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    <Zap size={18} />
                    <span>I don't need help</span>
                  </button>
                </Suckable>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GuidanceOverlay;
