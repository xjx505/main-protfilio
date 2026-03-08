import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-12 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(197,148,1,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(197,148,1,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="w-20 h-20 bg-accent/10 border border-accent/30 rounded-full flex items-center justify-center text-accent mx-auto mb-8">
            <ShieldAlert size={40} />
          </div>
          
          <h1 className="text-6xl font-display font-bold text-white mb-2 tracking-tighter">404</h1>
          <p className="text-accent font-mono text-xs uppercase tracking-[0.3em] mb-6">Access Restricted / Not Found</p>
          
          <p className="text-gray-400 text-sm mb-10 leading-relaxed">
            The data packet you're looking for has been purged or moved to a different sector.
          </p>
          
          <a 
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-lg hover:bg-accent transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Base
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;