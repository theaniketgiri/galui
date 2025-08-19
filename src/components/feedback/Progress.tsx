import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export const ProgressBar: React.FC<{ value: number; height?: number }> = ({ value, height = 8 }) => {
  const { theme } = useTheme();
  const pct = Math.max(0, Math.min(100, value));
  return (
    <View style={{ height, backgroundColor: theme.colors.border, borderRadius: 999, overflow: 'hidden' }}>
      <View style={{ width: `${pct}%`, height: '100%', backgroundColor: theme.colors.primary }} />
    </View>
  );
};

export const ProgressCircle: React.FC<{ value: number; size?: number; stroke?: number }> = () => {
  // Placeholder minimal implementation to keep bundle small; recommend integrating a vector lib for real arcs
  return null;
};


