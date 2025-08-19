import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../components/Button';
import { ThemeProvider } from '../theme/ThemeProvider';

describe('Button', () => {
  it('renders children and handles press', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <ThemeProvider>
        <Button onPress={onPress}>Tap</Button>
      </ThemeProvider>
    );
    const node = getByText('Tap');
    fireEvent.press(node);
    expect(onPress).toHaveBeenCalled();
  });
});


