import React from 'react';
import { Image, ImageProps, Text, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export interface AvatarProps extends Omit<ImageProps, 'source'> {
  uri?: string;
  name?: string;
  size?: number;
}

export const Avatar: React.FC<AvatarProps> = ({ uri, name, size = 40, style, ...rest }) => {
  const { theme } = useTheme();
  const initials = (name || '').trim().split(' ').slice(0, 2).map((n) => n.charAt(0).toUpperCase()).join('');
  const radius = size / 2;
  if (uri) {
    return <Image {...rest} source={{ uri }} style={[{ width: size, height: size, borderRadius: radius }, style]} />;
  }
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: theme.colors.muted,
          alignItems: 'center',
          justifyContent: 'center'
        },
        style
      ]}
    >
      <Text style={{ color: theme.colors.background, fontWeight: '700' }}>{initials || '?'}</Text>
    </View>
  );
};


