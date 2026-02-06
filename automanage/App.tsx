import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import HomeScreen from './app/src/screens/HomeScreen';
import LoginScreen from './app/src/screens/LoginScreem';
import MenuScreen from './app/src/screens/MenuScreen';
import VehicleDetailScreen from './app/src/screens/VehicleDetailScreen';
import VehicleFormScreen from './app/src/screens/VehicleFormScreen';
import VehicleListScreen from './app/src/screens/VehicleListScreen';

import { VehicleProvider } from './app/src/context/VehicleContext';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <VehicleProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Menu" component={MenuScreen} />
          <Stack.Screen name="ListaVeiculos" component={VehicleListScreen} />
          <Stack.Screen name="FormularioVeiculo" component={VehicleFormScreen} />
          <Stack.Screen name="VeiculoDetalhes" component={VehicleDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </VehicleProvider>
  );
}
