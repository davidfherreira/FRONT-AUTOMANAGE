import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Alert, Image, ScrollView, Text, View } from 'react-native';

import { Veiculo } from '../api/veiculos';
import { useVehicle } from '../context/VehicleContext';
import { styles } from './VehicleDetailScreen.styles';

import { InfoItem } from '../components/InfoItem';
import { PrimaryButton } from '../components/PrimaryButton';

export default function VehicleDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { removerVeiculo } = useVehicle();

  const veiculo: Veiculo | undefined = route.params?.veiculo;

  if (!veiculo || !veiculo.id) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Veículo não encontrado.</Text>
      </View>
    );
  }

  const confirmarExclusao = () => {
    Alert.alert(
      'Excluir veículo',
      'Tem certeza que deseja excluir este veículo?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await removerVeiculo(veiculo.id!);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{veiculo.modelo}</Text>

      {veiculo.imagem && (
  <Image
    source={{ uri: veiculo.imagem }}
    style={{ width: '100%', height: 200, borderRadius: 10, marginBottom: 12 }}
  />
)}
      <View style={styles.card}>
        <InfoItem label="Ano" value={veiculo.ano} />
        <InfoItem label="Placa" value={veiculo.placa} />
        <InfoItem label="Cor" value={veiculo.cor} />
        <InfoItem label="Chassi" value={veiculo.chassi} />
        <InfoItem label="KM" value={veiculo.km} />
        <InfoItem label="Valor de Compra" value={`R$ ${veiculo.valorCompra}`} />
        <InfoItem label="Valor de Venda" value={`R$ ${veiculo.valorVenda}`} />
      </View>

      <PrimaryButton
        title="Editar"
        onPress={() => navigation.navigate('FormularioVeiculo', { veiculo })}
      />

      <PrimaryButton
        title="Excluir"
        variant="danger"
        onPress={confirmarExclusao}
      />
    </ScrollView>
  );
}
