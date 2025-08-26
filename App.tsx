import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import TelaHome from './views/Home/Home';
import TelaInvestimento from './views/Investimento/Investimento';
import TelaFinanciamento from './views/Financiamento/Financiamento';
import { ListaParametrosNavegacao } from './types';

const PilhaNavegacao = createNativeStackNavigator<ListaParametrosNavegacao>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <PilhaNavegacao.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1F2937',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: '700',
          },
          headerShadowVisible: false,
        }}
      >
        <PilhaNavegacao.Screen
          name="Home"
          component={TelaHome}
          options={{ title: 'App Financeiro' }}
        />
        <PilhaNavegacao.Screen
          name="Investimento"
          component={TelaInvestimento}
          options={{ title: 'Simulador de Investimento' }}
        />
        <PilhaNavegacao.Screen
          name="Financiamento"
          component={TelaFinanciamento}
          options={{ title: 'Simulador de Financiamento' }}
        />
      </PilhaNavegacao.Navigator>
    </NavigationContainer>
  );
}