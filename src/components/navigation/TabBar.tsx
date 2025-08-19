import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface TabBarItem {
  key: string;
  label: string;
}

export interface TabBarProps {
  items: TabBarItem[];
  value: string;
  onChange: (key: string) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ items, value, onChange }) => {
  const { theme } = useTheme();
  return (
    <View style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: theme.colors.border }}>
      {items.map((it) => {
        const active = it.key === value;
        return (
          <Pressable key={it.key} onPress={() => onChange(it.key)} style={{ flex: 1, paddingVertical: 10, alignItems: 'center' }}>
            <Text style={{ color: active ? theme.colors.primary : theme.colors.muted }}>{it.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};


