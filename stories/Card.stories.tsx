import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Card } from '../src/components/Card';
import { Text } from '../src/components/Text';
import { Button } from '../src/components/Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <View style={{ padding: 16 }}>
        <Text variant="h3" style={{ marginBottom: 8 }}>
          Card Title
        </Text>
        <Text variant="body" style={{ marginBottom: 16 }}>
          This is a basic card component with some content inside.
        </Text>
        <Button title="Action" onPress={() => {}} />
      </View>
    ),
  },
};

export const WithShadow: Story = {
  args: {
    elevation: 4,
    children: (
      <View style={{ padding: 16 }}>
        <Text variant="h3" style={{ marginBottom: 8 }}>
          Elevated Card
        </Text>
        <Text variant="body">
          This card has a shadow effect applied to it.
        </Text>
      </View>
    ),
  },
};

export const Rounded: Story = {
  args: {
    borderRadius: 16,
    children: (
      <View style={{ padding: 16 }}>
        <Text variant="h3" style={{ marginBottom: 8 }}>
          Rounded Card
        </Text>
        <Text variant="body">
          This card has rounded corners for a softer appearance.
        </Text>
      </View>
    ),
  },
};

export const Interactive: Story = {
  args: {
    onPress: () => alert('Card pressed!'),
    children: (
      <View style={{ padding: 16 }}>
        <Text variant="h3" style={{ marginBottom: 8 }}>
          Interactive Card
        </Text>
        <Text variant="body">
          Tap this card to trigger an action.
        </Text>
      </View>
    ),
  },
};
