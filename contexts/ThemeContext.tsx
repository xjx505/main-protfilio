
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, THEMES } from '../constants/themes';

interface ThemeContextType {
  currentTheme: Theme;
  setThemeId: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<Theme>(THEMES[0]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('abed_portfolio_theme');
    if (saved) {
      const found = THEMES.find(t => t.id === saved);
      if (found) setCurrentTheme(found);
    }
  }, []);

  const setThemeId = (id: string) => {
    const found = THEMES.find(t => t.id === id);
    if (found) {
      setCurrentTheme(found);
      localStorage.setItem('abed_portfolio_theme', id);
    }
  };

  // Helper to convert HEX to RGB channels "r g b"
  const hexToRgb = (hex: string) => {
    // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => {
        return r + r + g + g + b + b;
    });

    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}` : '255 255 255';
  };

  // Apply CSS Variables
  useEffect(() => {
    const root = document.documentElement;
    const c = currentTheme.colors;

    const setInfo = (name: string, hex: string) => {
        root.style.setProperty(`--color-${name}`, hex);
        root.style.setProperty(`--color-${name}-rgb`, hexToRgb(hex));
    };

    setInfo('accent', c.accent);
    setInfo('bg', c.bg);
    setInfo('card', c.card);
    setInfo('border', c.border);
    // Mapping standard text-white to our dynamic textMain
    setInfo('text-main', c.textMain);
    setInfo('text-muted', c.textMuted);

    if (currentTheme.id === 'windows-os') {
      document.body.classList.add('theme-windows');
    } else {
      document.body.classList.remove('theme-windows');
    }

    if (currentTheme.id === '3d-immersive') {
      document.body.classList.add('theme-3d');
    } else {
      document.body.classList.remove('theme-3d');
    }

  }, [currentTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
