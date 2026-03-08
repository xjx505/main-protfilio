
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2, Terminal, MessageSquare } from 'lucide-react';
import TiltCard from './ui/TiltCard';
import SpotlightCard from './ui/SpotlightCard';
import Suckable from './ui/Suckable';
import { useEasterEgg } from '../contexts/EasterEggContext';

const SuggestionBox: React.FC = () => {
  const [form, setForm] = useState({ name: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const { unlockAchievement } = useEasterEgg();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message.trim()) return;

    setStatus('sending');

    try {
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate success
      setStatus('sent');
      setForm({ name: '', message: '' });
      unlockAchievement('Feedback Loop');
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 relative z-30">
      <Suckable>
        <TiltCard className="w-full">
          <SpotlightCard className="w-full bg-[#050505] border border-white/10 rounded-2xl p-6 md:p-10 relative overflow-hidden group">
            
            {/* Background Details */}
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none">
               <Terminal size={48} className="text-accent" />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(var(--color-accent-rgb),0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(var(--color-accent-rgb),0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                   <MessageSquare size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-white tracking-wide">TRANSMIT DATA</h3>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Direct uplink to operator</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name Input */}
                <div className="relative group/input">
                  <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2 block ml-1">Identity Protocol (Optional)</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="ENTER_NAME"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-sm font-mono text-white placeholder-gray-700 focus:outline-none focus:border-accent focus:bg-white/10 transition-all"
                  />
                </div>

                {/* Message Input */}
                <div className="relative group/input">
                  <label className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2 block ml-1">Payload Content</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="ENTER_MESSAGE_DATA..."
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-sm font-mono text-white placeholder-gray-700 focus:outline-none focus:border-accent focus:bg-white/10 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                    <button
                    type="submit"
                    disabled={status !== 'idle' || !form.message.trim()}
                    className={`
                        w-full py-4 rounded-lg font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden
                        ${status === 'sent' 
                            ? 'bg-green-500/20 text-green-500 border border-green-500' 
                            : status === 'error'
                                ? 'bg-red-500/20 text-red-500 border border-red-500'
                                : 'bg-accent/10 text-accent border border-accent/30 hover:bg-accent hover:text-black disabled:opacity-50 disabled:hover:bg-accent/10 disabled:hover:text-accent'}
                    `}
                    >
                    <AnimatePresence mode="wait">
                        {status === 'idle' && (
                        <motion.div 
                            key="idle"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="flex items-center gap-2"
                        >
                            <Send size={16} /> INITIALIZE TRANSMISSION
                        </motion.div>
                        )}
                        {status === 'sending' && (
                        <motion.div 
                            key="sending"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="flex items-center gap-2"
                        >
                            <Loader2 size={16} className="animate-spin" /> ENCRYPTING & SENDING...
                        </motion.div>
                        )}
                        {status === 'sent' && (
                        <motion.div 
                            key="sent"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="flex items-center gap-2"
                        >
                            <CheckCircle2 size={16} /> TRANSMISSION SUCCESSFUL
                        </motion.div>
                        )}
                        {status === 'error' && (
                        <motion.div 
                            key="error"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="flex items-center gap-2"
                        >
                            <AlertCircle size={16} /> UPLOAD FAILED. RETRY?
                        </motion.div>
                        )}
                    </AnimatePresence>
                    </button>
                </div>

              </form>
            </div>
          </SpotlightCard>
        </TiltCard>
      </Suckable>
    </div>
  );
};

export default SuggestionBox;
