import { useMemo } from 'react';
import type { Theme } from '../types/theme';
import { useThemeInternal } from '../theme/ThemeProvider';

export function useTheme(): { theme: Theme } {
  const { theme } = useThemeInternal();
  return useMemo(() => ({ theme }), [theme]);
}


