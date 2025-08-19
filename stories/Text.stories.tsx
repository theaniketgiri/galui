import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Text } from '../src/components/Text';

const meta: Meta<typeof Text> = {
  title: 'Basic/Text',
  component: Text
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Body: Story = {
  args: { children: 'Body text', variant: 'body' }
};

export const Heading: Story = {
  args: { children: 'Heading h3', variant: 'h3' }
};


