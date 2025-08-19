import React from 'react';
import { render } from '@testing-library/react-native';
import { Input } from '../components/Input';
import { ThemeProvider } from '../theme/ThemeProvider';

test('Input renders with placeholder', () => {
  const { getByPlaceholderText } = render(
    <ThemeProvider>
      <Input placeholder="Type" />
    </ThemeProvider>
  );
  expect(getByPlaceholderText('Type')).toBeTruthy();
});


