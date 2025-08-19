import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import RNCSilder from '@react-native-community/slider';

export const Slider: React.FC<React.ComponentProps<typeof RNCSilder>> = (props) => {
  return <RNCSilder {...props} />;
};


