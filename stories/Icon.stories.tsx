import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';

// Mock Icon component for Storybook
const Icon = ({ name, size = 24, color = '#000' }: any) => (
  <View
    style={{
      width: size,
      height: size,
      backgroundColor: color,
      borderRadius: size / 2,
      justifyContent: 'center',
      alignItems: 'center',
    }}
  >
    <Text style={{ color: 'white', fontSize: size * 0.4, fontWeight: 'bold' }}>
      {name.charAt(0).toUpperCase()}
    </Text>
  </View>
);

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'heart',
    size: 24,
  },
};

export const Small: Story = {
  args: {
    name: 'star',
    size: 16,
  },
};

export const Large: Story = {
  args: {
    name: 'home',
    size: 48,
  },
};

export const Colored: Story = {
  args: {
    name: 'check-circle',
    size: 24,
    color: '#4CAF50',
  },
};

export const Primary: Story = {
  args: {
    name: 'information',
    size: 24,
    color: '#007AFF',
  },
};

export const Warning: Story = {
  args: {
    name: 'alert-triangle',
    size: 24,
    color: '#FF9800',
  },
};

export const Error: Story = {
  args: {
    name: 'x-circle',
    size: 24,
    color: '#F44336',
  },
};

export const CommonIcons: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
      <Icon name="home" size={24} />
      <Icon name="user" size={24} />
      <Icon name="settings" size={24} />
      <Icon name="search" size={24} />
      <Icon name="heart" size={24} />
      <Icon name="star" size={24} />
      <Icon name="check" size={24} />
      <Icon name="x" size={24} />
      <Icon name="plus" size={24} />
      <Icon name="minus" size={24} />
    </View>
  ),
};

export const DifferentSizes: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
      <Icon name="heart" size={16} />
      <Icon name="heart" size={24} />
      <Icon name="heart" size={32} />
      <Icon name="heart" size={48} />
    </View>
  ),
};
