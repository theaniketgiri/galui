import React from 'react';
import { TextStyle } from 'react-native';
// eslint-disable-next-line import/no-extraneous-dependencies
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: TextStyle;
  accessibilityLabel?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 20, color = 'currentColor', style, accessibilityLabel }) => {
  return (
    <MaterialCommunityIcons
      name={name as any}
      size={size}
      color={color}
      style={style as any}
      accessibilityLabel={accessibilityLabel}
    />
  );
};


