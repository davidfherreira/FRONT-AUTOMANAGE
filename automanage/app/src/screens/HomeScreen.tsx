import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { styles } from './HomeScreen.styles';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AutoManage</Text>
      <Text style={styles.subtitle}>
        Sistema de gerenciamento de veículos
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Menu')}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </Pressable>
    </View>
  );
}
