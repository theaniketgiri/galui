import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface RadioButtonProps {
  value: string;
  selected?: boolean;
  onSelect?: (value: string) => void;
  label?: React.ReactNode;
}

export const RadioButton: React.FC<RadioButtonProps> = ({ value, selected, onSelect, label }) => {
  const { theme } = useTheme();
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={() => onSelect?.(value)} style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
        {selected ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.colors.primary }} /> : null}
      </View>
      {label}
    </Pressable>
  );
};

export interface RadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ value, onChange, children }) => {
  return React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    const childValue = (child.props as any).value as string;
    return React.cloneElement(child, { selected: childValue === value, onSelect: onChange } as any);
  }) as any;
};


