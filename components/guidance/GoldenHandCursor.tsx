
import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useGuidance } from '../../contexts/GuidanceContext';

const GoldenHandCursor: React.FC = () => {
  const { isHelpMode, activeTarget } = useGuidance();
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);
  
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHelpMode) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    
    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.style.cursor = 'auto';
    };
  }, [isHelpMode, isVisible]);

  if (!isHelpMode) return null;

  return (
    <motion.div
      style={{
        x,
        y,
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 99999,
        pointerEvents: 'none'
      }}
      className="mix-blend-difference"
    >
      <motion.div
        animate={{
          scale: activeTarget ? 1.5 : 1,
          rotate: activeTarget ? -10 : 0
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#C59401] drop-shadow-[0_0_5px_rgba(197,148,1,0.8)]"
        >
          <path 
            d="M10 11V8C10 7.44772 10.4477 7 11 7C11.5523 7 12 7.44772 12 8V11H10Z" 
            fill="currentColor"
          />
          <path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12ZM12.75 14.3333L12 17L9 12H12.75Z" 
            fill="white" // Masking shape roughly
            fillOpacity="0"
          />
          <path
            d="M7 14L2 19M17 14L22 19M12 2L12 5M2 12L5 12M19 12L22 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Actual Hand Shape */}
          <path 
            d="M7.5 12.5L9 6.5C9 5.67157 9.67157 5 10.5 5C11.3284 5 12 5.67157 12 6.5V11H13V5.5C13 4.67157 13.6716 4 14.5 4C15.3284 4 16 4.67157 16 5.5V11H17V6.5C17 5.67157 17.6716 5 18.5 5C19.3284 5 20 5.67157 20 6.5V14C20 17.866 16.866 21 13 21H12.5C9.46243 21 7 18.5376 7 15.5V13.5L7.5 12.5Z" 
            fill="black"
            stroke="#C59401"
            strokeWidth="2"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default GoldenHandCursor;
