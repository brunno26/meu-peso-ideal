import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import TelaPeso from './app/telas/TelaPeso';

const Stack= createStackNavigator();

export default function Navegacao() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="TelaPeso" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TelaPeso" component={TelaPeso} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}