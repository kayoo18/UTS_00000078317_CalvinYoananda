import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router'; 
import { AppContext } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

// ProjectUTS - Calvin Yoananda - 00000078317

export default function HistoryScreen() {
  const router = useRouter(); 
  const context = useContext(AppContext);
  
  const [searchQuery, setSearchQuery] = useState('');

  if (!context) return null;
  const { history, isDarkMode } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  // Filter data berdasarkan Search Bar
  const filteredHistory = history.filter((item) =>
    item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={[styles.container, theme.container]}>
      {/* Search Bar Section */}
      <View style={[styles.searchContainer, theme.card]}>
        <Ionicons name="search" size={20} color={isDarkMode ? '#888' : '#aaa'} />
        <TextInput
          style={[styles.searchInput, theme.text]}
          placeholder="Search Transaction ID..."
          placeholderTextColor={isDarkMode ? '#666' : '#999'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={80} color={isDarkMode ? '#333' : '#ccc'} />
          <Text style={[styles.emptyText, theme.text]}>Belum ada riwayat transaksi</Text>
        </View>
      ) : (
        <FlatList
          data={filteredHistory}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <View style={[styles.historyCard, theme.card]}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={[styles.idText, theme.text]}>Order ID: {item.id}</Text>
                  <Text style={[styles.dateText, theme.text]}>{item.date}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>Success</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.cardFooter}>
                <Text style={[styles.totalLabel, theme.text]}>Total Amount</Text>
                <Text style={[styles.totalValue, { color: '#00aeff' }]}>€ {item.total.toFixed(2)}</Text>
              </View>
              
              <TouchableOpacity 
                style={styles.detailBtn} 
                  onPress={() => {
                    router.push({
                      pathname: '/Riwayat/[id]' as any, // Tambahkan 'as any' di sini
                      params: { id: item.id }
                    });
                  }}
              >
                <Text style={styles.detailBtnText}>View Details</Text>
                <Ionicons name="chevron-forward" size={16} color="#00aeff" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  historyCard: {
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  idText: { fontWeight: 'bold', fontSize: 16 },
  dateText: { fontSize: 12, opacity: 0.6, marginTop: 4 },
  statusBadge: { backgroundColor: '#e6f7ff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusText: { color: '#1890ff', fontSize: 11, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 12, opacity: 0.2 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 14, opacity: 0.8 },
  totalValue: { fontSize: 18, fontWeight: 'bold' },
  detailBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#eee'
  },
  detailBtnText: { color: '#00aeff', fontWeight: 'bold', marginRight: 5 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 10, fontSize: 16, opacity: 0.5 },
});

const lightStyles = StyleSheet.create({
  container: { backgroundColor: '#F0F2F5' },
  card: { backgroundColor: '#ffffff' },
  text: { color: '#000' }
});

const darkStyles = StyleSheet.create({
  container: { backgroundColor: '#121212' },
  card: { backgroundColor: '#1E1E1E' },
  text: { color: '#FFF' }
});