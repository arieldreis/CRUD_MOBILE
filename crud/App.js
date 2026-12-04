import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Tela from './screens/Screen.js';

const Tab = createBottomTabNavigator();

// Uma segunda tela simples só para demonstrar a troca de abas
function TelaSobre() {
  return (
    <View style={styles.centro}>
      <Text style={styles.textoSobre}>App conectado ao Supabase!</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Configura os ícones da barra inferior
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Clientes') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Sobre') {
              iconName = focused ? 'information-circle' : 'information-circle-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#0066cc',
          tabBarInactiveTintColor: 'gray',
          headerStyle: { backgroundColor: '#0066cc' },
          headerTintColor: '#fff',
        })}
      >
        {/* Aba principal ligada ao arquivo tela.js */}
        <Tab.Screen name="Clientes" component={Tela} />
        
        {/* Aba secundária */}
        <Tab.Screen name="Sobre" component={TelaSobre} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6f8',
  },
  textoSobre: {
    fontSize: 18,
    color: '#333',
  },
});