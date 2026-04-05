import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AppContext } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

// ProjectUTS - Calvin Yoananda - 00000078317

export default function HistoryDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const context = useContext(AppContext);

  if (!context) return null;
  const { history, isDarkMode } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  // Cari data transaksi berdasarkan ID dari URL
  const transaction = history.find((item) => item.id === id);

  if (!transaction) {
    return (
      <View style={[styles.container, theme.container]}>
        <Text style={theme.text}>Data tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, theme.container]}>
      {/* Header Back Button */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={24} color="#00aeff" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[styles.title, theme.text]}>Order Details</Text>
        <Text style={[styles.orderId, theme.text]}>Code: {transaction.id}</Text>
        <Text style={[styles.date, theme.text]}>{transaction.date}</Text>

        <View style={[styles.divider, { backgroundColor: isDarkMode ? '#444' : '#eee' }]} />

        {/* List Produk yang dibeli */}
        <Text style={[styles.sectionTitle, theme.text]}>Products:</Text>
        {transaction.items.map((item: any, index: number) => (
          <View key={index} style={styles.itemRow}>
            <Text style={[styles.itemName, theme.text]}>
              {index + 1}. {item.name} ({item.quantity}x)
            </Text>
            <Text style={[styles.itemPrice, theme.text]}>
              € {(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}

        <View style={[styles.boldDivider, { backgroundColor: isDarkMode ? '#FFF' : '#000' }]} />

        {/* Total yang sejajar */}
        <View style={styles.itemRow}>
          <Text style={[styles.totalLabel, theme.text]}>Total</Text>
          <Text style={[styles.totalValue, theme.text]}>
            € {transaction.total.toFixed(2)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  backText: { color: '#00aeff', fontSize: 16, marginLeft: 5, fontWeight: 'bold' },
  content: { paddingHorizontal: 25 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  orderId: { fontSize: 16, fontWeight: '600', opacity: 0.8 },
  date: { fontSize: 14, opacity: 0.5, marginBottom: 20 },
  divider: { height: 1, marginVertical: 15 },
  boldDivider: { height: 2, marginVertical: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemName: { fontSize: 15, flex: 1 },
  itemPrice: { fontSize: 15, fontWeight: '500', marginLeft: 10 },
  totalLabel: { fontSize: 18, fontWeight: 'bold' },
  totalValue: { fontSize: 18, fontWeight: 'bold' },
});

const lightStyles = StyleSheet.create({
  container: { backgroundColor: '#F8F8F8' },
  text: { color: '#000' }
});

const darkStyles = StyleSheet.create({
  container: { backgroundColor: '#121212' },
  text: { color: '#FFF' }
});