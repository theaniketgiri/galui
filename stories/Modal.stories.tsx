import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Modal } from '../src/components/feedback/Modal';
import { Button } from '../src/components/Button';
import { Text } from '../src/components/Text';

const meta: Meta<typeof Modal> = {
  title: 'Components/Feedback/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const ModalWrapper = ({ children, ...props }: any) => {
  const [visible, setVisible] = useState(false);
  return (
    <View>
      <Button title="Open Modal" onPress={() => setVisible(true)} />
      <Modal visible={visible} onClose={() => setVisible(false)} {...props}>
        {children}
      </Modal>
    </View>
  );
};

export const Default: Story = {
  render: (args) => (
    <ModalWrapper {...args}>
      <View style={{ padding: 20 }}>
        <Text variant="h3" style={{ marginBottom: 16 }}>
          Modal Title
        </Text>
        <Text variant="body" style={{ marginBottom: 20 }}>
          This is a basic modal with some content.
        </Text>
        <Button title="Close" onPress={() => {}} />
      </View>
    </ModalWrapper>
  ),
};

export const WithCustomTitle: Story = {
  render: (args) => (
    <ModalWrapper title="Custom Title" {...args}>
      <View style={{ padding: 20 }}>
        <Text variant="body" style={{ marginBottom: 20 }}>
          This modal has a custom title in the header.
        </Text>
        <Button title="Close" onPress={() => {}} />
      </View>
    </ModalWrapper>
  ),
};

export const LargeModal: Story = {
  render: (args) => (
    <ModalWrapper size="large" {...args}>
      <View style={{ padding: 20 }}>
        <Text variant="h3" style={{ marginBottom: 16 }}>
          Large Modal
        </Text>
        <Text variant="body" style={{ marginBottom: 20 }}>
          This is a large modal that takes up more screen space.
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button title="Cancel" variant="secondary" onPress={() => {}} />
          <Button title="Confirm" onPress={() => {}} />
        </View>
      </View>
    </ModalWrapper>
  ),
};

export const SmallModal: Story = {
  render: (args) => (
    <ModalWrapper size="small" {...args}>
      <View style={{ padding: 20 }}>
        <Text variant="body" style={{ marginBottom: 20 }}>
          This is a small modal for quick confirmations.
        </Text>
        <Button title="OK" onPress={() => {}} />
      </View>
    </ModalWrapper>
  ),
};

export const WithoutBackdrop: Story = {
  render: (args) => (
    <ModalWrapper backdropOpacity={0} {...args}>
      <View style={{ padding: 20, backgroundColor: 'white', borderRadius: 8 }}>
        <Text variant="h3" style={{ marginBottom: 16 }}>
          No Backdrop
        </Text>
        <Text variant="body" style={{ marginBottom: 20 }}>
          This modal has no backdrop overlay.
        </Text>
        <Button title="Close" onPress={() => {}} />
      </View>
    </ModalWrapper>
  ),
};

export const CustomAnimation: Story = {
  render: (args) => (
    <ModalWrapper animationType="slide" {...args}>
      <View style={{ padding: 20 }}>
        <Text variant="h3" style={{ marginBottom: 16 }}>
          Slide Animation
        </Text>
        <Text variant="body" style={{ marginBottom: 20 }}>
          This modal uses slide animation instead of fade.
        </Text>
        <Button title="Close" onPress={() => {}} />
      </View>
    </ModalWrapper>
  ),
};
