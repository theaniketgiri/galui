import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface CheckboxProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  label?: React.ReactNode;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, disabled, label }) => {
  const { theme } = useTheme();
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} onPress={() => !disabled && onChange(!checked)} style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 4,
          borderWidth: 1,
          borderColor: theme.colors.border,
          backgroundColor: checked ? theme.colors.primary : 'transparent',
          marginRight: 8
        }}
      />
      {label}
    </Pressable>
  );
};


