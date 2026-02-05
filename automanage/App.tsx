import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './app/src/screens/HomeScreen';
import MenuScreen from './app/src/screens/MenuScreen';
import VehicleListScreen from './app/src/screens/VehicleListScreen';
import VehicleFormScreen from './app/src/screens/VehicleFormScreen';
import VehicleDetailScreen from './app/src/screens/VehicleDetailScreen';

import { VehicleProvider } from './app/src/context/VehicleContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <VehicleProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Menu" component={MenuScreen} />
          <Stack.Screen name="VehicleList" component={VehicleListScreen} />
          <Stack.Screen name="VehicleForm" component={VehicleFormScreen} />
          <Stack.Screen name="VehicleDetail" component={VehicleDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </VehicleProvider>
  );
}
