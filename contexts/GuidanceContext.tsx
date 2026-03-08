
import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { scanInteractions, InteractionData } from '../utils/interactionScanner';

export type ViewMode = 'standard' | 'minimal';

export interface RobotPreferences {
  textSize: number; 
  isCustomText: boolean;
  followMode: 'follow' | 'fixed_right' | 'fixed_left';
  interactionMode: 'hover' | 'click';
  highContrast: boolean;
  reducedMotion: boolean;
  presentationMode: boolean; 
}

interface GuidanceContextType {
  isHelpMode: boolean;
  isOverlayVisible: boolean;
  dataset: Map<HTMLElement, InteractionData>;
  enableHelpMode: () => void;
  disableHelpMode: () => void;
  hideOverlay: () => void;
  activeTarget: InteractionData | null;
  setActiveTarget: (data: InteractionData | null) => void;
  lastClickedAction: string | null;
  setLastClickedAction: (action: string | null) => void;
  robotPreferences: RobotPreferences;
  updateRobotPreferences: (prefs: Partial<RobotPreferences>) => void;
  resetPreferences: () => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isRobotHidden: boolean; // NEW
  toggleRobotHidden: () => void; // NEW
  revealRobot: () => void; // NEW explicit reveal
}

const GuidanceContext = createContext<GuidanceContextType | undefined>(undefined);

const DEFAULT_PREFS: RobotPreferences = {
  textSize: 14, 
  isCustomText: false,
  followMode: 'follow',
  interactionMode: 'hover',
  highContrast: false,
  reducedMotion: false,
  presentationMode: false
};

export const GuidanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isHelpMode, setIsHelpMode] = useState(true);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false); 
  const [dataset, setDataset] = useState<Map<HTMLElement, InteractionData>>(new Map());
  const [activeTarget, setActiveTarget] = useState<InteractionData | null>(null);
  const [lastClickedAction, setLastClickedAction] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('standard');
  // Initialize robot as hidden so it doesn't appear on Welcome Screen
  const [isRobotHidden, setIsRobotHidden] = useState(true); 
  
  const [robotPreferences, setRobotPreferences] = useState<RobotPreferences>(() => {
    if (typeof window !== 'undefined') {
        const saved = sessionStorage.getItem('abed_robot_prefs');
        if (saved) {
            try { 
              const parsed = JSON.parse(saved);
              return { ...parsed, presentationMode: false };
            } catch(e) {
              console.error('Failed to parse robot preferences from sessionStorage:', e);
            }
        }
    }
    return DEFAULT_PREFS;
  });

  const updateRobotPreferences = (newPrefs: Partial<RobotPreferences>) => {
      setRobotPreferences(prev => {
          const updated = { ...prev, ...newPrefs };
          if (typeof window !== 'undefined') {
              sessionStorage.setItem('abed_robot_prefs', JSON.stringify(updated));
          }
          return updated;
      });
  };

  const resetPreferences = () => {
      setRobotPreferences(DEFAULT_PREFS);
      if (typeof window !== 'undefined') {
          sessionStorage.removeItem('abed_robot_prefs');
      }
  };

  const toggleRobotHidden = () => {
      setIsRobotHidden(prev => !prev);
  };

  const revealRobot = () => {
      setIsRobotHidden(false);
  };

  const enableHelpMode = useCallback(() => {
    const data = scanInteractions();
    setDataset(data);
    setIsHelpMode(true);
    setIsOverlayVisible(false);
    
    const observer = new MutationObserver(() => {
        const newData = scanInteractions();
        setDataset(newData);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isHelpMode) {
        const data = scanInteractions();
        setDataset(data);
    }
  }, []);

  const disableHelpMode = () => {
    setIsHelpMode(false);
    setIsOverlayVisible(false);
  };

  const hideOverlay = () => setIsOverlayVisible(false);

  return (
    <GuidanceContext.Provider value={{
      isHelpMode,
      isOverlayVisible,
      dataset,
      enableHelpMode,
      disableHelpMode,
      hideOverlay,
      activeTarget,
      setActiveTarget,
      lastClickedAction,
      setLastClickedAction,
      robotPreferences,
      updateRobotPreferences,
      resetPreferences,
      viewMode,
      setViewMode,
      isRobotHidden,
      toggleRobotHidden,
      revealRobot
    }}>
      {children}
    </GuidanceContext.Provider>
  );
};

export const useGuidance = () => {
  const context = useContext(GuidanceContext);
  if (!context) {
    throw new Error('useGuidance must be used within a GuidanceProvider');
  }
  return context;
};
