
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import '../utils/blackHoleAnimator'; 

interface BlackHoleContextType {
  isActive: boolean;
  triggerBlackHole: () => void;
  viewportCenter: { x: number; y: number };
}

const BlackHoleContext = createContext<BlackHoleContextType | undefined>(undefined);

export const BlackHoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isActive, setIsActive] = useState(false);
  const [viewportCenter, setViewportCenter] = useState({ x: 0, y: 0 });

  const triggerBlackHole = () => {
    setViewportCenter({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    });
    setIsActive(true);
  };

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        if ((window as any).blackHoleAnimator) {
            (window as any).blackHoleAnimator.suck();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <BlackHoleContext.Provider value={{ isActive, triggerBlackHole, viewportCenter }}>
      {children}
    </BlackHoleContext.Provider>
  );
};

export const useBlackHole = () => {
  const context = useContext(BlackHoleContext);
  if (!context) {
    throw new Error('useBlackHole must be used within a BlackHoleProvider');
  }
  return context;
};
    