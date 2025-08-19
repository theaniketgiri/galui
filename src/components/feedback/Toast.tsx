import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

type ToastStatus = 'success' | 'warning' | 'error' | 'info';

interface ToastItem {
  id: number;
  message: string;
  status: ToastStatus;
}

interface ToastContextValue {
  show: (message: string, status?: ToastStatus) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const remove = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const show = useCallback((message: string, status: ToastStatus = 'info') => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, message, status }]);
    setTimeout(() => remove(id), 3000);
  }, [remove]);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <View pointerEvents="none" style={{ position: 'absolute', bottom: 16, left: 0, right: 0, paddingHorizontal: 16 }}>
        {toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.message}
            status={t.status}
            color={(theme.colors as any)[(t.status + 'Contrast') as any] as string}
            background={(theme.colors as any)[t.status] as string}
          />
        ))}
      </View>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export const Toast: React.FC<{ message: string; status: ToastStatus; color: string; background: string }> = ({ message, color, background }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 200, easing: Easing.out(Easing.ease), useNativeDriver: true }).start();
  }, [opacity]);
  return (
    <Animated.View style={{ opacity, backgroundColor: background, marginTop: 8, borderRadius: 10, padding: 12 }}>
      <Text style={{ color }}>{message}</Text>
    </Animated.View>
  );
};


