import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface ActionSheetProps {
  visible: boolean;
  options: { label: string; onPress: () => void; destructive?: boolean }[];
  onClose: () => void;
  title?: string;
}

export const ActionSheet: React.FC<ActionSheetProps> = ({ visible, onClose, options, title }) => {
  const { theme } = useTheme();
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' }} onPress={onClose}>
        <View style={{ backgroundColor: theme.colors.surface, padding: theme.spacing.md, borderTopLeftRadius: 16, borderTopRightRadius: 16 }}>
          {title ? <Text style={{ fontWeight: '700', marginBottom: 8, color: theme.colors.text }}>{title}</Text> : null}
          {options.map((opt, idx) => (
            <Pressable key={idx} onPress={() => { opt.onPress(); onClose(); }} style={{ paddingVertical: 14 }}>
              <Text style={{ color: opt.destructive ? theme.colors.error : theme.colors.text }}>{opt.label}</Text>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
};


