import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './MenuScreen.styles';

export default function MenuScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu</Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Lista Veiculos')}
      >
        <Text style={styles.buttonText}>Veículos</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.secondary]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Voltar</Text>
      </Pressable>
    </View>
  );
}
