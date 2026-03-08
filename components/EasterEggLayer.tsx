
import React, { useEffect, useRef } from 'react';
import { useEasterEgg } from '../contexts/EasterEggContext';
import { motion, AnimatePresence } from 'framer-motion';

const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01ABED2008'.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let x = 0; x < columns; x++) drops[x] = 1;

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0F0';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[9998] pointer-events-none mix-blend-screen opacity-80" />;
};

const ConfettiExplosion: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  return (
    <div className="absolute pointer-events-none" style={{ left: x, top: y }}>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200 + 100, // Gravity effect
            opacity: 0,
            rotate: Math.random() * 360,
            scale: 0
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute w-2 h-2 bg-[#C59401] rounded-full shadow-[0_0_10px_#C59401]"
        />
      ))}
    </div>
  );
};

const EasterEggLayer: React.FC = () => {
  const { activeMode, isGlitching, confettiEvents, setMode } = useEasterEgg();

  // Konami Code Listener
  useEffect(() => {
    let keys: string[] = [];
    // Key sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A
    const konami = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    
    const handleKey = (e: KeyboardEvent) => {
      // Normalize everything to lowercase to catch "ArrowUp" as "arrowup" and "B" as "b"
      keys.push(e.key.toLowerCase());
      keys = keys.slice(-10);
      
      if (JSON.stringify(keys) === JSON.stringify(konami)) {
        setMode(activeMode === 'matrix' ? 'default' : 'matrix');
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeMode, setMode]);

  return (
    <>
      {/* 1. MATRIX MODE */}
      {activeMode === 'matrix' && <MatrixRain />}

      {/* 2. NIGHT VISION MODE */}
      {activeMode === 'night-vision' && (
        <div className="fixed inset-0 z-[9999] pointer-events-none mix-blend-multiply bg-[#00ff00] opacity-20">
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-50 mix-blend-overlay"></div>
           <div className="absolute inset-0 border-[50px] border-black opacity-80 rounded-[100px] blur-xl"></div>
           <div className="absolute top-10 right-10 text-green-500 font-mono text-xl animate-pulse">REC ●</div>
        </div>
      )}

      {/* 3. CRT RETRO MODE */}
      {activeMode === 'retro' && (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
           <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />
           <div className="absolute inset-0 box-border border-4 border-black/20 rounded-[2rem] shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]" />
        </div>
      )}

      {/* 4. PARTY GAMER MODE */}
      {activeMode === 'party' && (
        <style>{`
          :root {
            animation: rainbow 5s linear infinite;
          }
          @keyframes rainbow {
            0% { --color-accent: #ff0000; }
            20% { --color-accent: #ffff00; }
            40% { --color-accent: #00ff00; }
            60% { --color-accent: #00ffff; }
            80% { --color-accent: #0000ff; }
            100% { --color-accent: #ff00ff; }
          }
          .text-accent, .bg-accent, .border-accent {
            transition: all 0.5s ease;
            filter: hue-rotate(360deg);
            animation: hueRotate 5s infinite linear;
          }
          @keyframes hueRotate {
            from { filter: hue-rotate(0deg); }
            to { filter: hue-rotate(360deg); }
          }
        `}</style>
      )}

      {/* 5. VOID MODE */}
      {activeMode === 'void' && (
        <div className="fixed inset-0 z-[9997] bg-black" />
      )}

      {/* 6. GLITCH EFFECT (Global) */}
      <AnimatePresence>
        {isGlitching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-white mix-blend-difference pointer-events-none"
          >
             <div className="absolute top-0 left-0 w-full h-10 bg-black/50 translate-y-20 skew-x-12"></div>
             <div className="absolute bottom-0 right-0 w-full h-20 bg-black/50 -translate-y-20 -skew-x-12"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. CONFETTI EVENTS */}
      {confettiEvents.map(event => (
        <ConfettiExplosion key={event.id} x={event.x} y={event.y} />
      ))}
    </>
  );
};

export default EasterEggLayer;
