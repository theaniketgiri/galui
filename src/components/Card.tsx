import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export interface CardProps extends ViewProps {
  elevation?: keyof import('../types/theme').Elevation;
  bordered?: boolean;
  radius?: keyof import('../types/theme').RadiusScale;
}

export const Card: React.FC<CardProps> = ({ style, elevation = 'level1', bordered = false, radius = 'md', ...rest }) => {
  const { theme } = useTheme();
  const e = theme.elevation[elevation] || theme.elevation.level1;
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius[radius],
          borderWidth: bordered ? 1 : 0,
          borderColor: theme.colors.border,
          elevation: e.elevation,
          shadowColor: e.shadowColor,
          shadowOpacity: e.shadowOpacity,
          shadowRadius: e.shadowRadius,
          shadowOffset: e.shadowOffset
        },
        style
      ]}
    />
  );
};


