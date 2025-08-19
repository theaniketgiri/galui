import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface ContainerProps extends ViewProps {
  maxWidth?: number | 'sm' | 'md' | 'lg' | 'xl';
  padding?: keyof import('../../types/theme').SpacingScale;
}

const maxWidthMap = (bp: number) => ({ maxWidth: bp, alignSelf: 'center' as const, width: '100%' as const });

export const Container: React.FC<ContainerProps> = ({ style, maxWidth = 'lg', padding = 'md', ...rest }) => {
  const { theme } = useTheme();
  const bpValue = typeof maxWidth === 'number' ? maxWidth : theme.breakpoints[maxWidth];
  return (
    <View
      {...rest}
      style={[
        maxWidthMap(bpValue),
        { padding: theme.spacing[padding] },
        style
      ]}
    />
  );
};


