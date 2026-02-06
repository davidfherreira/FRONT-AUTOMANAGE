import { useNavigation, useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, View } from 'react-native';

import { Veiculo } from '../api/veiculos';
import { styles } from './VehicleFormScreen.styles';

import { atualizarVeiculo, criarVeiculo } from '../api/veiculos';
import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';

export default function VehicleFormScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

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

  const [imagem, setImagem] = useState<any>(null);

  const escolherImagem = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!perm.granted) {
      Alert.alert('Permissão necessária');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
    });
    

    if (!result.canceled) {
      setImagem(result.assets[0]);
    }
  };

  const salvar = async () => {
    if (!modelo || !ano) {
      Alert.alert('Erro', 'Modelo e ano são obrigatórios');
      return;
    }
  
    try {
      const veiculoData: Veiculo = {
        modelo,
        ano: Number(ano),
        placa,
        cor,
        chassi,
        km: Number(km),
        valorCompra: Number(valorCompra),
        valorVenda: Number(valorVenda),
      
      };
  
      if (veiculo?.id) {
        await atualizarVeiculo(veiculo.id, veiculoData);
      } else {
        await criarVeiculo(veiculoData);
      }
  
      navigation.navigate('ListaVeiculos');
    } catch (error: any) {
      console.log(error.response?.data || error.message);
      Alert.alert('Erro', 'Erro ao salvar veículo');
      navigation.goBack();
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

      <PrimaryButton title="Selecionar Imagem" onPress={escolherImagem} />

      {imagem && (
        <View style={{ alignItems: 'center', marginVertical: 12 }}>
          <Image
            source={{ uri: imagem.uri }}
            style={{ width: 220, height: 160, borderRadius: 8 }}
          />
        </View>
      )}

      <PrimaryButton title="Salvar" onPress={salvar} />
    </ScrollView>
  );
}
