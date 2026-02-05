import React from 'react';
import { TextInput } from 'react-native';

type Props = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'numeric';
};

export function FormInput({
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
}: Props) {
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      style={{
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 8,
        marginBottom: 12,
      }}
    />
  );
}
