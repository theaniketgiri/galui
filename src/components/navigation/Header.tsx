import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface HeaderProps extends ViewProps {
  title?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, left, right, style, ...rest }) => {
  const { theme } = useTheme();
  return (
    <View {...rest} style={[{ height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface }, style]}>
      <View style={{ width: 56, alignItems: 'flex-start' }}>{left}</View>
      <View style={{ flex: 1, alignItems: 'center' }}>
        {!!title && <Text style={{ fontSize: theme.typography.sizes.h5, fontWeight: '700', color: theme.colors.text }}>{title}</Text>}
      </View>
      <View style={{ width: 56, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
};


