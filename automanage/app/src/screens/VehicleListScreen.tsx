import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Veiculo, deletarVeiculo, listarVeiculos } from '../api/veiculos';
import { styles } from './VehicleListScreen.styles';

export default function VehicleListScreen() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const navigation = useNavigation<any>();

  const carregar = async () => {
    try {
      const data = await listarVeiculos();
      setVeiculos(data);
    } catch (e) {
      console.log('Erro ao carregar veículos', e);
    }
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

  const renderItem = ({ item }: { item: Veiculo }) => {
    const imageUri =
      typeof item.imagem === 'string'
        ? item.imagem
        : item.imagem

    return (
      <View style={styles.card}>
        {/* ===== IMAGEM ===== */}
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={{
              width: '100%',
              height: 160,
              borderRadius: 8,
              marginBottom: 10,
            }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={{
              width: '100%',
              height: 160,
              borderRadius: 8,
              marginBottom: 10,
              backgroundColor: '#ddd',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text>Sem imagem</Text>
          </View>
        )}

        <Text style={styles.title}>{item.modelo}</Text>
        <Text>{item.ano}</Text>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('VeiculoDetalhes', { veiculo: item })
          }
        >
          <Text style={styles.link}>Ver detalhes</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => confirmarExclusao(item.id!)}>
          <Text style={styles.delete}>Excluir</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={veiculos}
        keyExtractor={(item) => item.id!}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('FormularioVeiculo')}
      >
        <Text style={styles.addText}>+ Novo Veículo</Text>
      </TouchableOpacity>
    </View>
  );
}
