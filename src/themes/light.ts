import type { Theme } from '../types/theme';
import { lightPalette } from '../tokens/palette';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';
import { radius } from '../tokens/radius';
import { elevation } from '../tokens/elevation';
import { breakpoints } from '../tokens/breakpoints';

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightPalette,
  spacing,
  typography,
  radius,
  elevation,
  breakpoints
};


