import React, { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { Veiculo } from '../api/veiculos';
import { useVehicle } from '../context/VehicleContext';
import { styles } from './VehicleFormScreen.styles';

import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';

export default function VehicleFormScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { adicionarVeiculo, editarVeiculo } = useVehicle();

  const veiculo: Veiculo | undefined = route.params?.veiculo;

  const [modelo, setModelo] = useState(veiculo?.modelo || '');
  const [ano, setAno] = useState(veiculo?.ano ? String(veiculo.ano) : '');
  const [placa, setPlaca] = useState(veiculo?.placa || '');
  const [cor, setCor] = useState(veiculo?.cor || '');
  const [chassi, setChassi] = useState(veiculo?.chassi || '');
  const [km, setKm] = useState(veiculo?.km ? String(veiculo.km) : '');
  const [valorCompra, setValorCompra] = useState(
    veiculo?.valorCompra ? String(veiculo.valorCompra) : ''
  );
  const [valorVenda, setValorVenda] = useState(
    veiculo?.valorVenda ? String(veiculo.valorVenda) : ''
  );

  const salvar = async () => {
    if (!modelo || !ano) {
      Alert.alert('Erro', 'Modelo e ano são obrigatórios');
      return;
    }

    const payload: Veiculo = {
      modelo,
      ano: Number(ano),
      placa,
      cor,
      chassi,
      km: Number(km) || 0,
      valorCompra: Number(valorCompra) || 0,
      valorVenda: Number(valorVenda) || 0,
    };

    try {
      if (veiculo?.id) {
        await editarVeiculo(veiculo.id, payload);
      } else {
        await adicionarVeiculo(payload);
      }

      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Erro ao salvar veículo');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <FormInput placeholder="Modelo" value={modelo} onChangeText={setModelo} />

      <FormInput
        placeholder="Ano"
        value={ano}
        onChangeText={setAno}
        keyboardType="numeric"
      />

      <FormInput placeholder="Placa" value={placa} onChangeText={setPlaca} />
      <FormInput placeholder="Cor" value={cor} onChangeText={setCor} />
      <FormInput placeholder="Chassi" value={chassi} onChangeText={setChassi} />

      <FormInput
        placeholder="KM"
        value={km}
        onChangeText={setKm}
        keyboardType="numeric"
      />

      <FormInput
        placeholder="Valor de Compra"
        value={valorCompra}
        onChangeText={setValorCompra}
        keyboardType="numeric"
      />

      <FormInput
        placeholder="Valor de Venda"
        value={valorVenda}
        onChangeText={setValorVenda}
        keyboardType="numeric"
      />

      <PrimaryButton title="Salvar" onPress={salvar} />
    </ScrollView>
  );
}
