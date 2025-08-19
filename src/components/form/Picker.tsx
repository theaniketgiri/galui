import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Picker as RNPicker } from '@react-native-picker/picker';

export const Picker: React.FC<React.ComponentProps<typeof RNPicker>> = (props) => {
  return <RNPicker {...props} />;
};


