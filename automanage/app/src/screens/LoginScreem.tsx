import { StackNavigationProp } from '@react-navigation/stack';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './LoginScreen.styles';

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../api/firebase";

// Tipagem das rotas
type RootStackParamList = {
  Login: undefined;
  ListaVeiculos: undefined;
};

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: Props) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const entrar = async () => {
    if (!login || !password) {
      Alert.alert("Erro", "Preencha email e senha");
      return;
    }

    try {
      setLoading(true);

      const cred = await signInWithEmailAndPassword(
        auth,
        login,
        password
      );

      // pega token — você vai usar na API depois
      const token = await cred.user.getIdToken();

      //console.log("TOKEN:", token);

      navigation.replace('ListaVeiculos');

    } catch (error: any) {
      Alert.alert("Login inválido", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AutoManage</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={login}
        onChangeText={setLogin}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={entrar}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Entrando..." : "Entrar"}
        </Text>
      </TouchableOpacity>

    </View>
  );
}
