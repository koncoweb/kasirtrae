import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { ShopProvider } from './src/context/ShopContext';

import HomeScreen from './src/screens/HomeScreen';
import ProductListScreen from './src/screens/ProductListScreen';
import ProductFormScreen from './src/screens/ProductFormScreen';
import PosScreen from './src/screens/PosScreen';
import HistoryScreen from './src/screens/HistoryScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <ShopProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#007AFF' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Menu Utama' }} />
          <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'Daftar Produk' }} />
          <Stack.Screen name="ProductForm" component={ProductFormScreen} options={{ title: 'Form Produk' }} />
          <Stack.Screen name="Pos" component={PosScreen} options={{ title: 'Kasir' }} />
          <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Riwayat Transaksi' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ShopProvider>
  );
}
