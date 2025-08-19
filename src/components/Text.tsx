import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import type { BaseComponentProps } from '../types';
import { useTheme } from '../hooks/useTheme';

export interface TextProps extends RNTextProps, BaseComponentProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'small';
  color?: string;
}

export const Text: React.FC<TextProps> = ({ variant = 'body', style, color, ...rest }) => {
  const { theme } = useTheme();
  const size = theme.typography.sizes[variant];
  const weight = variant.startsWith('h') ? theme.typography.weights.bold : theme.typography.weights.regular;
  return (
    <RNText
      {...rest}
      style={[
        {
          fontFamily: theme.typography.fontFamily,
          fontSize: size,
          color: color || theme.colors.text,
          fontWeight: weight as any
        },
        style
      ]}
    />
  );
};


