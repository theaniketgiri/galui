import React from 'react';
import { Pressable, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface FabProps {
  onPress?: () => void;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export const Fab: React.FC<FabProps> = ({ onPress, icon, style }) => {
  const { theme } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[{
        position: 'absolute',
        right: 16,
        bottom: 16,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center'
      }, style]}
    >
      {icon}
    </Pressable>
  );
};


