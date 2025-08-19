import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import type { Variant } from '../types';

export interface BadgeProps extends ViewProps {
  variant?: Extract<Variant, 'success' | 'warning' | 'error' | 'info' | 'primary' | 'secondary'>;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'primary', style, children, ...rest }) => {
  const { theme } = useTheme();
  const bg = (theme.colors as any)[variant] || theme.colors.primary;
  const colorKey = (variant + 'Contrast') as keyof typeof theme.colors;
  const color = ((theme.colors as any)[colorKey] as string) || theme.colors.primaryContrast;
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: bg,
          paddingVertical: 2,
          paddingHorizontal: 8,
          borderRadius: theme.radius.full,
          alignSelf: 'flex-start'
        },
        style
      ]}
    >
      <Text style={{ color, fontSize: theme.typography.sizes.small, fontWeight: '600' }}>{children}</Text>
    </View>
  );
};


