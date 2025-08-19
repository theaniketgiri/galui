import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Input } from '../src/components/Input';

const meta: Meta<typeof Input> = {
  title: 'Basic/Input',
  component: Input
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { placeholder: 'Type here' }
};

export const Error: Story = {
  args: { placeholder: 'Email', error: 'Invalid email' }
};


