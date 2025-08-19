import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export const LoadingSpinner: React.FC<{ size?: 'small' | 'large'; color?: string }> = ({ size = 'large', color }) => {
  const { theme } = useTheme();
  return <ActivityIndicator size={size} color={color || theme.colors.primary} />;
};

export const Skeleton: React.FC<{ width?: number; height?: number; radius?: number }> = ({ width, height = 16, radius }) => {
  const { theme } = useTheme();
  return (
    <View style={{ width: width ?? '100%', height, borderRadius: radius ?? theme.radius.sm, backgroundColor: theme.mode === 'light' ? '#E6E8EB' : '#2C2F33' }} />
  );
};


