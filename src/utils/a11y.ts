import { AccessibilityProps } from 'react-native';

export function a11yRole(role: AccessibilityProps['accessibilityRole']): AccessibilityProps {
  return { accessibilityRole: role };
}

export function a11yLabel(label?: string): AccessibilityProps {
  return label ? { accessibilityLabel: label } : {};
}


