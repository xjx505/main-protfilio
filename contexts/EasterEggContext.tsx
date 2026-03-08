
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type EasterEggMode = 'default' | 'matrix' | 'retro' | 'night-vision' | 'blueprint' | 'party' | 'void';

interface EasterEggContextType {
  activeMode: EasterEggMode;
  setMode: (mode: EasterEggMode) => void;
  triggerConfetti: (x: number, y: number) => void;
  triggerGlitch: () => void;
  isGlitching: boolean;
  confettiEvents: { x: number; y: number; id: number }[];
  unlockAchievement: (name: string) => void;
  achievements: string[];
}

const EasterEggContext = createContext<EasterEggContextType | undefined>(undefined);

export const EasterEggProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeMode, setActiveMode] = useState<EasterEggMode>('default');
  const [isGlitching, setIsGlitching] = useState(false);
  const [confettiEvents, setConfettiEvents] = useState<{ x: number; y: number; id: number }[]>([]);
  const [achievements, setAchievements] = useState<string[]>([]);

  const triggerConfetti = (x: number, y: number) => {
    const id = Date.now();
    setConfettiEvents(prev => [...prev, { x, y, id }]);
    setTimeout(() => {
      setConfettiEvents(prev => prev.filter(e => e.id !== id));
    }, 2000);
  };

  const triggerGlitch = () => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 800); // 0.8s glitch
  };

  const unlockAchievement = (name: string) => {
    if (!achievements.includes(name)) {
      setAchievements(prev => [...prev, name]);
      // Could add a toast notification here later
      console.log(`🏆 Achievement Unlocked: ${name}`);
    }
  };

  return (
    <EasterEggContext.Provider value={{
      activeMode,
      setMode: setActiveMode,
      triggerConfetti,
      triggerGlitch,
      isGlitching,
      confettiEvents,
      unlockAchievement,
      achievements
    }}>
      {children}
    </EasterEggContext.Provider>
  );
};

export const useEasterEgg = () => {
  const context = useContext(EasterEggContext);
  if (!context) {
    throw new Error('useEasterEgg must be used within an EasterEggProvider');
  }
  return context;
};
