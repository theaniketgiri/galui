import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Checkbox } from '../src/components/form/Checkbox';
import { Text } from '../src/components/Text';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Form/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Accept terms and conditions',
  },
};

export const Checked: Story = {
  args: {
    label: 'I agree to the terms',
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled checkbox',
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked checkbox',
    checked: true,
    disabled: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Required field',
    error: 'This field is required',
  },
};

export const Large: Story = {
  args: {
    label: 'Large checkbox',
    size: 'large',
  },
};

export const Small: Story = {
  args: {
    label: 'Small checkbox',
    size: 'small',
  },
};

export const CustomColor: Story = {
  args: {
    label: 'Custom colored checkbox',
    color: '#FF6B6B',
  },
};

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <Checkbox
        label="Click to toggle"
        checked={checked}
        onValueChange={setChecked}
      />
    );
  },
};

export const Group: Story = {
  render: () => {
    const [values, setValues] = useState({
      option1: false,
      option2: true,
      option3: false,
    });

    const handleChange = (key: string, value: boolean) => {
      setValues(prev => ({ ...prev, [key]: value }));
    };

    return (
      <View style={{ gap: 12 }}>
        <Text variant="h4" style={{ marginBottom: 8 }}>
          Select your preferences:
        </Text>
        <Checkbox
          label="Email notifications"
          checked={values.option1}
          onValueChange={(value) => handleChange('option1', value)}
        />
        <Checkbox
          label="Push notifications"
          checked={values.option2}
          onValueChange={(value) => handleChange('option2', value)}
        />
        <Checkbox
          label="SMS notifications"
          checked={values.option3}
          onValueChange={(value) => handleChange('option3', value)}
        />
      </View>
    );
  },
};
