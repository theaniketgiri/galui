import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface AlertProps extends ViewProps {
  status?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  description?: string;
}

export const Alert: React.FC<AlertProps> = ({ status = 'info', title, description, style, children, ...rest }) => {
  const { theme } = useTheme();
  const bg = theme.colors[status];
  const colorKey = (status + 'Contrast') as keyof typeof theme.colors;
  const color = theme.colors[colorKey] as string;

  return (
    <View {...rest} style={[{ backgroundColor: bg, borderRadius: theme.radius.md, padding: theme.spacing.md }, style]}>
      {title ? <Text style={{ color, fontWeight: '700', marginBottom: 4 }}>{title}</Text> : null}
      {description ? <Text style={{ color }}>{description}</Text> : children}
    </View>
  );
};


