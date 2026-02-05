import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { listarVeiculos, deletarVeiculo, Veiculo } from '../api/veiculos';
import { useNavigation } from '@react-navigation/native';
import { styles } from './VehicleListScreen.styles';

export default function VehicleListScreen() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const navigation = useNavigation<any>();

  const carregar = async () => {
    const data = await listarVeiculos();
    setVeiculos(data);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', carregar);
    return unsubscribe;
  }, [navigation]);

  const confirmarExclusao = (id: string) => {
    Alert.alert(
      'Excluir veículo',
      'Tem certeza que deseja excluir?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await deletarVeiculo(id);
            carregar();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={veiculos}
        keyExtractor={(item) => item.id!}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.modelo}</Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('VehicleDetail', { veiculo: item })
              }
            >
              <Text style={styles.link}>Ver detalhes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => confirmarExclusao(item.id!)}
            >
              <Text style={styles.delete}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('VehicleForm')}
      >
        <Text style={styles.addText}>+ Novo Veículo</Text>
      </TouchableOpacity>
    </View>
  );
}
