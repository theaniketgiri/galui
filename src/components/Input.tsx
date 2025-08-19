import React, { forwardRef, useMemo, useState } from 'react';
import { TextInput, TextInputProps, View, StyleSheet, Text } from 'react-native';
import type { BaseComponentProps } from '../types';
import { useTheme } from '../hooks/useTheme';

export interface InputProps extends TextInputProps, BaseComponentProps {
  error?: string;
  isInvalid?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { style, error, isInvalid, placeholderTextColor, ...rest },
  ref
) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);

  const styles = useMemo(() => {
    const borderColor = isInvalid || error ? theme.colors.error : focused ? theme.colors.primary : theme.colors.border;
    return StyleSheet.create({
      wrapper: { width: '100%' },
      input: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: theme.radius.md,
        borderWidth: 1,
        borderColor,
        backgroundColor: theme.colors.surface,
        color: theme.colors.text,
        fontFamily: theme.typography.fontFamily,
        fontSize: theme.typography.sizes.body
      },
      error: { marginTop: 6, color: theme.colors.error, fontSize: theme.typography.sizes.small }
    });
  }, [theme, focused, isInvalid, error]);

  return (
    <View style={styles.wrapper}>
      <TextInput
        ref={ref}
        {...rest}
        style={[styles.input, style]}
        onFocus={(e) => {
          setFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          rest.onBlur?.(e);
        }}
        placeholderTextColor={placeholderTextColor || theme.colors.muted}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
});


