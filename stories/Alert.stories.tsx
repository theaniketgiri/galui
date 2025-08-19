import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Alert } from '../src/components/feedback/Alert';
import { Button } from '../src/components/Button';

const meta: Meta<typeof Alert> = {
  title: 'Components/Feedback/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Information',
    message: 'This is an informational alert message.',
    variant: 'info',
  },
};

export const Success: Story = {
  args: {
    title: 'Success',
    message: 'Your action was completed successfully!',
    variant: 'success',
  },
};

export const Warning: Story = {
  args: {
    title: 'Warning',
    message: 'Please review your input before proceeding.',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    title: 'Error',
    message: 'Something went wrong. Please try again.',
    variant: 'error',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Confirm Action',
    message: 'Are you sure you want to delete this item?',
    variant: 'warning',
    actions: [
      {
        title: 'Cancel',
        onPress: () => alert('Cancelled'),
        variant: 'secondary',
      },
      {
        title: 'Delete',
        onPress: () => alert('Deleted'),
        variant: 'error',
      },
    ],
  },
};

export const Dismissible: Story = {
  args: {
    title: 'Dismissible Alert',
    message: 'This alert can be dismissed by tapping the close button.',
    variant: 'info',
    dismissible: true,
    onDismiss: () => alert('Alert dismissed'),
  },
};

export const WithoutTitle: Story = {
  args: {
    message: 'This is an alert without a title.',
    variant: 'info',
  },
};

export const LongMessage: Story = {
  args: {
    title: 'Long Message',
    message: 'This is a very long alert message that demonstrates how the component handles text that wraps to multiple lines. It should display properly without breaking the layout.',
    variant: 'info',
  },
};
