import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface StackProps extends ViewProps {
  direction?: 'vertical' | 'horizontal';
  spacing?: keyof import('../../types/theme').SpacingScale;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
}

export const Stack: React.FC<StackProps> = ({
  direction = 'vertical',
  spacing = 'md',
  style,
  align,
  justify,
  children,
  ...rest
}) => {
  const { theme } = useTheme();
  const isRow = direction === 'horizontal';

  const spacedChildren = React.Children.toArray(children).map((child, index, arr) => {
    const marginStyle = isRow
      ? { marginRight: index === arr.length - 1 ? 0 : theme.spacing[spacing] }
      : { marginBottom: index === arr.length - 1 ? 0 : theme.spacing[spacing] };
    return <View key={index} style={marginStyle}>{child as any}</View>;
  });

  return (
    <View
      {...rest}
      style={[
        { flexDirection: isRow ? 'row' : 'column', alignItems: align, justifyContent: justify },
        style
      ]}
    >
      {spacedChildren}
    </View>
  );
};


