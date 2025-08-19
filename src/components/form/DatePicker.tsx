import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Platform, Pressable, Text } from 'react-native';

export interface DatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
  mode?: 'date' | 'time' | 'datetime';
}

export const DatePicker: React.FC<DatePickerProps> = ({ value, onChange, mode = 'date' }) => {
  const [visible, setVisible] = React.useState(false);

  if (Platform.OS !== 'ios' && visible) {
    setVisible(false);
  }

  return (
    <>
      <Pressable onPress={() => setVisible(true)}>
        <Text>{value.toDateString()}</Text>
      </Pressable>
      {visible && (
        <DateTimePicker
          value={value}
          mode={mode === 'datetime' ? 'date' : mode}
          onChange={(e: DateTimePickerEvent, d?: Date) => {
            if (d) onChange(d);
            if (Platform.OS !== 'ios') setVisible(false);
          }}
        />
      )}
    </>
  );
};


