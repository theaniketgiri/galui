export type { Theme, ColorMode, TypographyScale, SpacingScale, Elevation, Breakpoints } from './theme';

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'warning' | 'error' | 'info';

export interface BaseComponentProps {
  testID?: string;
  accessibilityLabel?: string;
}


