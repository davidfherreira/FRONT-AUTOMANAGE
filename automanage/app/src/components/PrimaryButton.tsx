import React from 'react';
import { Pressable, Text } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'danger';
};

export function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: variant === 'danger' ? '#dc2626' : '#2563eb',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 12,
      }}
    >
      <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
        {title}
      </Text>
    </Pressable>
  );
}
