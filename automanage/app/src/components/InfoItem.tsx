import React from 'react';
import { View, Text } from 'react-native';

type Props = {
  label: string;
  value: string | number;
};

export function InfoItem({ label, value }: Props) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ color: '#6b7280', fontSize: 13 }}>{label}</Text>
      <Text style={{ fontSize: 16, fontWeight: '500' }}>
        {value || '-'}
      </Text>
    </View>
  );
}
