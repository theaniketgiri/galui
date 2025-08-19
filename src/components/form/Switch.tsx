import React from 'react';
import { Switch as RNSwitch, SwitchProps as RNSwitchProps } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export interface SwitchProps extends RNSwitchProps {}

export const Switch: React.FC<SwitchProps> = (props) => {
  const { theme } = useTheme();
  return <RNSwitch {...props} thumbColor={props.thumbColor} trackColor={{ false: theme.colors.border, true: theme.colors.primary }} />;
};


