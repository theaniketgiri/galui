declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import React from 'react';
  import { TextStyle } from 'react-native';
  export interface IconProps {
    name: string;
    size?: number;
    color?: string;
    style?: TextStyle;
    accessibilityLabel?: string;
  }
  const Component: React.ComponentType<IconProps>;
  export default Component;
}



