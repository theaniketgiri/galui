import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Button } from '../src/components/Button';

const meta: Meta<typeof Button> = {
  title: 'Basic/Button',
  component: Button
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: 'Press me', variant: 'primary' }
};

export const Outline: Story = {
  args: { children: 'Press me', variant: 'outline' }
};


