import React, { forwardRef, useMemo } from 'react';
import { ActivityIndicator, GestureResponderEvent, Pressable, StyleSheet, Text as RNText, ViewStyle, View } from 'react-native';
import type { Variant, Size, BaseComponentProps } from '../types';
import { useTheme } from '../hooks/useTheme';

export interface ButtonProps extends BaseComponentProps {
  children?: React.ReactNode;
  variant?: Extract<Variant, 'primary' | 'secondary' | 'outline' | 'ghost'>;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
}

export const Button = forwardRef<View, ButtonProps>(function Button(
  { children, variant = 'primary', size = 'md', disabled, loading, fullWidth, onPress, testID, accessibilityLabel },
  ref
) {
  const { theme } = useTheme();

  const { containerStyle, textStyle, spinnerColor } = useMemo(() => {
    const paddingY = size === 'sm' ? 8 : size === 'lg' ? 14 : 12;
    const paddingX = size === 'sm' ? 12 : size === 'lg' ? 20 : 16;
    const borderRadius = theme.radius.md;

    let backgroundColor = theme.colors.primary;
    let borderColor = 'transparent';
    let color = theme.colors.primaryContrast;
    let pressedBg: string | undefined;

    if (variant === 'secondary') {
      backgroundColor = theme.colors.secondary;
      color = theme.colors.secondaryContrast;
    } else if (variant === 'outline') {
      backgroundColor = 'transparent';
      borderColor = theme.colors.border;
      color = theme.colors.text;
      pressedBg = theme.mode === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)';
    } else if (variant === 'ghost') {
      backgroundColor = 'transparent';
      color = theme.colors.text;
      pressedBg = theme.mode === 'light' ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)';
    }

    const style = StyleSheet.create({
      container: {
        paddingVertical: paddingY,
        paddingHorizontal: paddingX,
        borderRadius,
        backgroundColor,
        borderWidth: variant === 'outline' ? 1 : 0,
        borderColor,
        alignItems: 'center',
        justifyContent: 'center'
      } as ViewStyle,
      text: {
        color,
        fontFamily: theme.typography.fontFamily,
        fontSize: size === 'sm' ? 14 : size === 'lg' ? 18 : 16,
        fontWeight: theme.typography.weights.medium as any
      }
    });

    return { containerStyle: style.container, textStyle: style.text, spinnerColor: color, pressedBg };
  }, [theme, variant, size]);

  return (
    <Pressable
      ref={ref}
      onPress={onPress}
      disabled={disabled || loading}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      style={({ pressed }) => [
        containerStyle,
        fullWidth && { alignSelf: 'stretch' },
        pressed && { opacity: variant === 'primary' || variant === 'secondary' ? 0.9 : 1, backgroundColor: (containerStyle as any).backgroundColor === 'transparent' ? undefined : (containerStyle as any).backgroundColor }
      ]}
    >
      {loading ? <ActivityIndicator color={spinnerColor} /> : <RNText style={textStyle}>{children}</RNText>}
    </Pressable>
  );
});


