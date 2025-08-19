import type { Theme } from '../types/theme';
import { darkPalette } from '../tokens/palette';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';
import { radius } from '../tokens/radius';
import { elevation } from '../tokens/elevation';
import { breakpoints } from '../tokens/breakpoints';

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkPalette,
  spacing,
  typography,
  radius,
  elevation,
  breakpoints
};


