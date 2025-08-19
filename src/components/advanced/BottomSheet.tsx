import React, { useRef } from 'react';
import { Animated, PanResponder, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  height?: number;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ visible, onClose, children, height = 400 }) => {
  const { theme } = useTheme();
  const translateY = useRef(new Animated.Value(height)).current;

  React.useEffect(() => {
    Animated.timing(translateY, { toValue: visible ? 0 : height, duration: 220, useNativeDriver: true }).start(({ finished }) => {
      if (finished && !visible) onClose();
    });
  }, [visible, height, translateY, onClose]);

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 4,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(Math.min(g.dy, height));
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > height / 3) {
          Animated.timing(translateY, { toValue: height, duration: 180, useNativeDriver: true }).start(() => onClose());
        } else {
          Animated.timing(translateY, { toValue: 0, duration: 180, useNativeDriver: true }).start();
        }
      }
    })
  ).current;

  return (
    <Animated.View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, transform: [{ translateY }] }} {...pan.panHandlers}>
      <View style={{ backgroundColor: theme.colors.surface, borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: theme.spacing.md, height }}>
        <View style={{ alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: theme.colors.border, marginBottom: 8 }} />
        {children}
      </View>
    </Animated.View>
  );
};


