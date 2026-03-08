
import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const Observer: React.FC = () => {
  const [isPeeking, setIsPeeking] = useState(false);
  const eyeRef = useRef<HTMLDivElement>(null);
  
  // Motion values for smooth eye tracking
  const mouseY = useMotionValue(0);
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const pupilX = useMotionValue(0);
  const pupilY = useMotionValue(0);
  const smoothPupilX = useSpring(pupilX, { stiffness: 300, damping: 30 });
  const smoothPupilY = useSpring(pupilY, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Trigger Zone: Right 150px of the screen
      const triggerZone = 150;
      if (innerWidth - clientX < triggerZone) {
        setIsPeeking(true);
      } else {
        setIsPeeking(false);
      }

      // Eye follows mouse vertically on the screen edge
      const relativeY = Math.min(Math.max(clientY, 100), innerHeight - 100);
      mouseY.set(relativeY - innerHeight / 2); // Center '0' is middle of screen

      // Pupil Tracking
      // Calculate angle/distance for the pupil inside the eye
      if (eyeRef.current) {
        // Eye position (fixed right, vertical centered relative to container)
        const eyeX = innerWidth; 
        const eyeY = clientY; // We approximate eye Y is moving with us, or fixed.
        // Actually the container moves with mouse Y roughly? 
        // Let's simplify: Pupil just looks at mouse position relative to center of eye
        
        // Since the eye is locked to the right side, it always looks "Left" towards the mouse
        // Max pupil movement
        const range = 8; 
        
        // X looks left (negative) based on distance
        const distX = Math.min((innerWidth - clientX) / 20, range);
        pupilX.set(-distX);
        
        // Y looks up/down slightly based on relative height, 
        // but since the WHOLE EYE moves up/down, pupil can stay mostly centered or react slightly
        // Let's make it subtle
        pupilY.set(0); 
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed top-0 right-0 h-full w-20 pointer-events-none z-50 flex items-center justify-center">
      {/* Moving Container attached to Y */}
      <motion.div 
        style={{ y: smoothY }}
        className="absolute right-0"
      >
        <motion.div
          initial={{ x: 100 }}
          animate={{ x: isPeeking ? -10 : 80 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="relative"
          ref={eyeRef}
        >
          {/* Robot Arm / Socket */}
          <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-32 h-4 bg-gray-900 border border-gray-700 rounded-l-full"></div>
          
          {/* Main Eye Housing */}
          <div className="relative w-16 h-16 rounded-full bg-gray-900 border-2 border-accent shadow-[0_0_20px_rgba(197,148,1,0.4)] flex items-center justify-center overflow-hidden">
            {/* Grid/Lens Texture */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
            
            {/* Scanlines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.5)_50%,_transparent_50%)] bg-[length:100%_4px] opacity-30"></div>

            {/* Sclera/Inner glow */}
            <div className="w-12 h-12 rounded-full bg-gray-800 shadow-inner flex items-center justify-center">
                
                {/* Pupil Group */}
                <motion.div 
                    style={{ x: smoothPupilX, y: smoothPupilY }}
                    className="w-6 h-6 rounded-full bg-accent shadow-[0_0_15px_#C59401] flex items-center justify-center relative"
                >
                    <div className="w-2 h-2 rounded-full bg-white opacity-90 absolute top-1 right-1"></div>
                    <div className="w-full h-[1px] bg-black opacity-30 absolute top-1/2 -translate-y-1/2"></div>
                    <div className="h-full w-[1px] bg-black opacity-30 absolute left-1/2 -translate-x-1/2"></div>
                </motion.div>
            </div>
            
            {/* Glass Reflection */}
            <div className="absolute top-2 left-2 w-4 h-2 bg-white opacity-20 rounded-full rotate-[-45deg]"></div>
          </div>
          
          {/* Decorative bits */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-700"></div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-700"></div>

        </motion.div>
      </motion.div>
    </div>
  );
};

export default Observer;
