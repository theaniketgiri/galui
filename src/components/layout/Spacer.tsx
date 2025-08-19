import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface SpacerProps {
  size?: keyof import('../../types/theme').SpacingScale | number;
  direction?: 'vertical' | 'horizontal';
}

export const Spacer: React.FC<SpacerProps> = ({ size = 'md', direction = 'vertical' }) => {
  const { theme } = useTheme();
  const value = typeof size === 'number' ? size : theme.spacing[size];
  return <View style={direction === 'vertical' ? { height: value } : { width: value }} />;
};


