import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export interface DividerProps extends ViewProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?: number;
}

export const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', thickness = 1, style, ...rest }) => {
  const { theme } = useTheme();
  const isHorizontal = orientation === 'horizontal';
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: theme.colors.border,
          height: isHorizontal ? thickness : '100%',
          width: isHorizontal ? '100%' : thickness
        },
        style
      ]}
    />
  );
};


