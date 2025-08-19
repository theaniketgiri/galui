import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface BreadcrumbItem {
  key: string;
  label: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onPress: (key: string) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onPress }) => {
  const { theme } = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {items.map((it, idx) => (
        <React.Fragment key={it.key}>
          <Pressable onPress={() => onPress(it.key)}>
            <Text style={{ color: theme.colors.primary }}>{it.label}</Text>
          </Pressable>
          {idx < items.length - 1 ? <Text style={{ color: theme.colors.muted, marginHorizontal: 6 }}>/</Text> : null}
        </React.Fragment>
      ))}
    </View>
  );
};


