import React from 'react';
import { LayoutAnimation, Platform, Pressable, UIManager, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export interface AccordionProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ title, children, defaultOpen }) => {
  const { theme } = useTheme();
  const [open, setOpen] = React.useState(!!defaultOpen);
  return (
    <View style={{ borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.md, overflow: 'hidden' }}>
      <Pressable
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setOpen((o) => !o);
        }}
        style={{ padding: theme.spacing.md, backgroundColor: theme.colors.surface }}
      >
        {title}
      </Pressable>
      {open ? <View style={{ padding: theme.spacing.md }}>{children}</View> : null}
    </View>
  );
};


