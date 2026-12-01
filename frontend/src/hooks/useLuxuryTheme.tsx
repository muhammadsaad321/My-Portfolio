import React, { createContext, useContext, useEffect, useState } from 'react';

export type LuxuryThemeAccent = 'gold' | 'cyan' | 'emerald' | 'amethyst';

interface LuxuryThemeContextType {
  theme: LuxuryThemeAccent;
  setTheme: (theme: LuxuryThemeAccent) => void;
  accent: {
    name: string;
    hex: string;
    soft: string;
    badgeBg: string;
    border: string;
    glow: string;
    buttonClass: string;
  };
}

const ACCENT_MAP: Record<LuxuryThemeAccent, {
  name: string;
  hex: string;
  soft: string;
  badgeBg: string;
  border: string;
  glow: string;
  buttonClass: string;
}> = {
  gold: {
    name: 'Champagne Gold',
    hex: '#D4AF37',
    soft: '#F2DFA4',
    badgeBg: 'rgba(212, 175, 55, 0.12)',
    border: '#D4AF37',
    glow: 'rgba(212, 175, 55, 0.25)',
    buttonClass: 'bg-[#D4AF37] text-zinc-950 hover:bg-[#e0be48]',
  },
  cyan: {
    name: 'Titanium Cyan',
    hex: '#56C7F5',
    soft: '#C4E9FF',
    badgeBg: 'rgba(86, 199, 245, 0.12)',
    border: '#56C7F5',
    glow: 'rgba(86, 199, 245, 0.24)',
    buttonClass: 'bg-[#56C7F5] text-zinc-950 hover:bg-[#7ad5f8]',
  },
  emerald: {
    name: 'Emerald Noir',
    hex: '#34D399',
    soft: '#B6F2D8',
    badgeBg: 'rgba(52, 211, 153, 0.12)',
    border: '#34D399',
    glow: 'rgba(52, 211, 153, 0.22)',
    buttonClass: 'bg-[#34D399] text-zinc-950 hover:bg-[#5ee0ad]',
  },
  amethyst: {
    name: 'Royal Amethyst',
    hex: '#B57BFA',
    soft: '#E1CBFF',
    badgeBg: 'rgba(181, 123, 250, 0.12)',
    border: '#B57BFA',
    glow: 'rgba(181, 123, 250, 0.24)',
    buttonClass: 'bg-[#B57BFA] text-zinc-950 hover:bg-[#c896fb]',
  },
};

const LuxuryThemeContext = createContext<LuxuryThemeContextType | undefined>(undefined);

export const LuxuryThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<LuxuryThemeAccent>('gold');

  useEffect(() => {
    const saved = localStorage.getItem('saad_luxury_theme') as LuxuryThemeAccent;
    if (saved && ACCENT_MAP[saved]) {
      setThemeState(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'gold');
    }
  }, []);

  const setTheme = (newTheme: LuxuryThemeAccent) => {
    setThemeState(newTheme);
    localStorage.setItem('saad_luxury_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <LuxuryThemeContext.Provider value={{ theme, setTheme, accent: ACCENT_MAP[theme] }}>
      {children}
    </LuxuryThemeContext.Provider>
  );
};

export const useLuxuryTheme = () => {
  const context = useContext(LuxuryThemeContext);
  if (!context) throw new Error('useLuxuryTheme must be used within LuxuryThemeProvider');
  return context;
};
