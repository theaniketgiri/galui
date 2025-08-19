import React from 'react';
import { Modal as RNModal, View, ViewProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface ModalProps extends ViewProps {
  visible: boolean;
  onRequestClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ visible, onRequestClose, style, children, ...rest }) => {
  const { theme } = useTheme();
  return (
    <RNModal transparent visible={visible} onRequestClose={onRequestClose} animationType="fade">
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' }}>
        <View {...rest} style={[{ backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, padding: theme.spacing.lg, minWidth: 280 }, style]}>
          {children}
        </View>
      </View>
    </RNModal>
  );
};


