export type ColorMode = 'light' | 'dark';

export interface Palette {
  primary: string;
  primaryContrast: string;
  secondary: string;
  secondaryContrast: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  success: string;
  successContrast: string;
  warning: string;
  warningContrast: string;
  error: string;
  errorContrast: string;
  info: string;
  infoContrast: string;
}

export interface TypographyScale {
  fontFamily: string;
  fontFamilyMonospace: string;
  sizes: {
    h1: number; h2: number; h3: number; h4: number; h5: number; h6: number;
    body: number; caption: number; small: number;
  };
  lineHeights: { tight: number; normal: number; relaxed: number };
  weights: { regular: string | number; medium: string | number; bold: string | number };
}

export interface SpacingScale {
  none: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
  '3xl': number;
}

export interface RadiusScale {
  none: number;
  sm: number;
  md: number;
  lg: number;
  full: number;
}

export interface ElevationShadow {
  elevation: number;
  shadowColor: string;
  shadowOpacity: number;
  shadowRadius: number;
  shadowOffset: { width: number; height: number };
  webBoxShadow: string;
}

export type Elevation = Record<'level0' | 'level1' | 'level2' | 'level3' | 'level4', ElevationShadow>;

export interface Breakpoints {
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface Theme {
  mode: ColorMode;
  colors: Palette;
  typography: TypographyScale;
  spacing: SpacingScale;
  radius: RadiusScale;
  elevation: Elevation;
  breakpoints: Breakpoints;
}


