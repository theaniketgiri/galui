import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Avatar } from '../src/components/Avatar';
import { Text } from '../src/components/Text';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'medium',
    source: { uri: 'https://via.placeholder.com/100' },
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    source: { uri: 'https://via.placeholder.com/50' },
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    source: { uri: 'https://via.placeholder.com/150' },
  },
};

export const WithFallback: Story = {
  args: {
    size: 'medium',
    source: { uri: 'https://invalid-url.com/image.jpg' },
    fallback: 'JD',
  },
};

export const Circular: Story = {
  args: {
    size: 'medium',
    source: { uri: 'https://via.placeholder.com/100' },
    variant: 'circular',
  },
};

export const Square: Story = {
  args: {
    size: 'medium',
    source: { uri: 'https://via.placeholder.com/100' },
    variant: 'square',
  },
};

export const WithBorder: Story = {
  args: {
    size: 'medium',
    source: { uri: 'https://via.placeholder.com/100' },
    borderWidth: 3,
    borderColor: '#007AFF',
  },
};

export const Group: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <Avatar size="small" source={{ uri: 'https://via.placeholder.com/50' }} />
      <Avatar size="medium" source={{ uri: 'https://via.placeholder.com/100' }} />
      <Avatar size="large" source={{ uri: 'https://via.placeholder.com/150' }} />
    </View>
  ),
};
