import { Ionicons } from '@expo/vector-icons'; // Menggunakan Ionicons agar logo pasti muncul 
import { Tabs } from 'expo-router';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppContext } from '../../context/AppContext';

export default function TabLayout() {
  const context = useContext(AppContext);
  
  if (!context) return null;
  
  const { isDarkMode, cart } = context;

  // Menghitung total quantity item di keranjang untuk badge [cite: 40, 48, 49]
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Tabs
      screenOptions={{
        // Pengaturan Tema Warna sesuai Context [cite: 22, 39]
        tabBarActiveTintColor: isDarkMode ? '#FFFFFF' : '#007AFF',
        tabBarStyle: {
          backgroundColor: isDarkMode ? '#1A1A1A' : '#FFFFFF',
        },
        headerShown: true, // Aktifkan header untuk Navbar [cite: 37, 40]
        headerStyle: {
          backgroundColor: isDarkMode ? '#333333' : '#F8F8F8',
        },
        headerTitleStyle: {
          color: isDarkMode ? '#FFFFFF' : '#000000',
          fontWeight: 'bold',
        },
        headerTitle: "Café Lutece - Court of Fontaine", // Nama Toko [cite: 21, 66]
        headerRight: () => (
          <TouchableOpacity style={{ marginRight: 20 }}>
            {/* Logo Keranjang menggunakan Ionicons  */}
            <Ionicons 
              name="cart-outline" 
              size={28} 
              color={isDarkMode ? '#FFFFFF' : '#000000'} 
            />
            {/* Badge Keranjang jika ada isi  */}
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="search" color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -6,
    top: -3,
    backgroundColor: 'red', // Warna badge merah 
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});