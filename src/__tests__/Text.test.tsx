import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from '../components/Text';
import { ThemeProvider } from '../theme/ThemeProvider';

test('Text renders body by default', () => {
  const { getByText } = render(
    <ThemeProvider>
      <Text>Hello</Text>
    </ThemeProvider>
  );
  expect(getByText('Hello')).toBeTruthy();
});


