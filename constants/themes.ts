
export interface Theme {
  id: string;
  name: string;
  type: 'dark' | 'light';
  colors: {
    accent: string;      // Main brand color (Gold, Blue, etc.)
    accentDim: string;   // Lower opacity or darker shade for borders/glows
    bg: string;          // Main background
    card: string;        // Card/Panel background
    textMain: string;    // Primary text color (replacing white)
    textMuted: string;   // Secondary text (gray)
    border: string;      // Border colors
  };
}

export const THEMES: Theme[] = [
  {
    id: 'default',
    name: 'Cyber Gold',
    type: 'dark',
    colors: {
      accent: '#C59401',
      accentDim: '#5c4500',
      bg: '#000000',
      card: '#0a0a0a',
      textMain: '#ffffff',
      textMuted: '#9ca3af',
      border: '#262626',
    },
  },
  {
    id: 'cyber-blue',
    name: 'Neon Blue',
    type: 'dark',
    colors: {
      accent: '#00f0ff',
      accentDim: '#004a50',
      bg: '#02040a',
      card: '#08101c',
      textMain: '#e0f7ff',
      textMuted: '#64748b',
      border: '#1e293b',
    },
  },
  {
    id: 'crimson-moon',
    name: 'Red Moon',
    type: 'dark',
    colors: {
      accent: '#FF2A2A', 
      accentDim: '#5a0000',
      bg: '#0a0000',
      card: '#140000',
      textMain: '#ffecec',
      textMuted: '#ffb3b3',
      border: '#3d0000',
    },
  },
  {
    id: 'rose-glitch',
    name: 'Cute Pink',
    type: 'dark',
    colors: {
      accent: '#FF66C4', 
      accentDim: '#8a2be2',
      bg: '#1a0510',
      card: '#260a1b',
      textMain: '#ffe0f0',
      textMuted: '#fbcfe8',
      border: '#501a30',
    },
  },
  {
    id: 'hacker',
    name: 'Hacker Green',
    type: 'dark',
    colors: {
      accent: '#39FF14',
      accentDim: '#003b0f',
      bg: '#000000',
      card: '#050a05',
      textMain: '#ccffda',
      textMuted: '#4ade80',
      border: '#003300',
    },
  },
  {
    id: 'royal',
    name: 'Deep Purple',
    type: 'dark',
    colors: {
      accent: '#9d4edd',
      accentDim: '#3c096c',
      bg: '#05010a',
      card: '#10041f',
      textMain: '#f3e8ff',
      textMuted: '#a855f7',
      border: '#240a3d',
    },
  },
  {
    id: 'windows-os',
    name: 'Windows OS Old Style',
    type: 'light',
    colors: {
      accent: '#000080',
      accentDim: '#000040',
      bg: '#008080',
      card: '#c0c0c0',
      textMain: '#000000',
      textMuted: '#333333',
      border: '#ffffff',
    },
  },
  {
    id: '3d-immersive',
    name: '3D Immersive Skin',
    type: 'dark',
    colors: {
      accent: '#C59401',
      accentDim: '#5c4500',
      bg: '#000000',
      card: '#0a0a0a',
      textMain: '#ffffff',
      textMuted: '#9ca3af',
      border: '#262626',
    },
  }
];
