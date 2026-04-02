import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext } from '../../context/AppContext';

export default function GenericPage() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { isDarkMode } = context;

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#1A1A1A' : '#F8F8F8' }]}>
      <Text style={{ color: isDarkMode ? '#FFF' : '#000', fontSize: 18 }}>
        Halaman Sedang Dalam Pengembangan
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});