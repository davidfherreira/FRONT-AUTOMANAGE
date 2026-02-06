import React from 'react';
import { Pressable, Text, View } from 'react-native';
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
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </Pressable>
    </View>
  );
}
