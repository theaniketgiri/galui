import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import type { Theme, ColorMode } from '../types/theme';
import { lightTheme } from '../themes/light';
import { darkTheme } from '../themes/dark';

interface ThemeContextValue {
  theme: Theme;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export interface ThemeProviderProps {
  children: ReactNode;
  initialColorMode?: ColorMode;
  value?: Partial<Theme>;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialColorMode = 'light',
  value
}) => {
  const [mode, setMode] = useState<ColorMode>(initialColorMode);

  const baseTheme = mode === 'light' ? lightTheme : darkTheme;
  const theme = useMemo<Theme>(() => ({ ...baseTheme, ...value }), [baseTheme, value]);

  const contextValue = useMemo<ThemeContextValue>(
    () => ({ theme, colorMode: mode, setColorMode: setMode }),
    [theme, mode]
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};

export function useThemeInternal(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}


