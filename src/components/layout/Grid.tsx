import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface GridProps extends ViewProps {
  columns?: 2 | 3 | 4 | 6 | 12;
  gap?: keyof import('../../types/theme').SpacingScale;
}

export const Grid: React.FC<GridProps> = ({ columns = 12, gap = 'md', style, children, ...rest }) => {
  const { theme } = useTheme();
  const gapPx = theme.spacing[gap];
  const basis = `${(100 / columns).toFixed(4)}%` as const;

  const wrapped = React.Children.toArray(children).map((child, idx) => (
    <View key={idx} style={{ width: basis as any, padding: gapPx / 2 }}>{child as any}</View>
  ));

  return (
    <View {...rest} style={[{ flexDirection: 'row', flexWrap: 'wrap', margin: -gapPx / 2 }, style]}>
      {wrapped}
    </View>
  );
};


