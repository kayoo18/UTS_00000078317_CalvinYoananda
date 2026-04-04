import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function CartScreen() {
  const context = useContext(AppContext);
  if (!context) return null;

  // Tambahkan history dan setHistory dari context
  const { cart, addToCart, removeFromCart, clearCart, isDarkMode, history, setHistory } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  const dynamicColor = isDarkMode ? '#eee' : '#333';
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // FUNGSI BARU: Generate Transaction ID (3 Huruf + 3 Angka) - Poin 6 UTS
  const generateTransactionID = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    let letters = '';
    let digits = '';
    for (let i = 0; i < 3; i++) {
      letters += chars.charAt(Math.floor(Math.random() * chars.length));
      digits += nums.charAt(Math.floor(Math.random() * nums.length));
    }
    return letters + digits;
  };

const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert("Oops!", "Keranjang kamu masih kosong.");
      return;
    }

    // 1. Buat object transaksi baru
    const newTransaction = {
      id: generateTransactionID(),
      date: new Date().toLocaleString('id-ID'),
      items: [...cart],
      total: totalPrice,
    };

    // 2. Simpan ke History
    setHistory([newTransaction, ...history]);

    // 3. LANGSUNG KOSONGKAN KERANJANG DI SINI
    // Ini yang bikin item langsung hilang dari layar saat popup muncul
    clearCart();

    // 4. Baru munculkan notifikasi
    Alert.alert(
      "Checkout Berhasil",
      `ID Transaksi: ${newTransaction.id}\nPesanan kamu sedang disiapkan!`,
      [{ text: "OK" }] // onPress dihapus karena clearCart sudah dipanggil di atas
    );
  };

  return (
    <View style={[styles.container, theme.container]}>
      <ScrollView style={{ flex: 1 }}>
        {cart.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={80} color={isDarkMode ? '#333' : '#ccc'} />
            <Text style={[styles.emptyText, theme.text]}>Keranjang masih kosong</Text>
          </View>
        ) : (
          cart.map((item) => (
            <View key={item.id} style={[styles.cartBar, theme.card, { borderBottomColor: isDarkMode ? '#333' : '#eee' }]}>
              <Image source={item.image} style={styles.productImage} resizeMode="contain" />
              <View style={styles.infoContainer}>
                <Text style={[styles.productName, theme.text]}>{item.name}</Text>
                <Text style={[styles.productPrice, theme.text]}>€ {(item.price * item.quantity).toFixed(2)}</Text>
              </View>
              <View style={[styles.quantityContainer, { borderColor: dynamicColor }]}>
                <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.qtyBtn}>
                  <Text style={[styles.qtyBtnText, { color: dynamicColor }]}>-</Text>
                </TouchableOpacity>
                <Text style={[styles.qtyText, theme.text]}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => addToCart(item)} style={styles.qtyBtn}>
                  <Text style={[styles.qtyBtnText, { color: dynamicColor }]}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <View style={[styles.summaryContainer, theme.card]}>
        <View style={styles.summaryLine}>
          <Text style={[styles.summaryLabel, theme.text]}>Total</Text>
          <Text style={[styles.summaryTotal, theme.text]}>€ {totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
  emptyText: { marginTop: 10, fontSize: 16, opacity: 0.5 },
  cartBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  productImage: { width: 60, height: 60, borderRadius: 8 },
  infoContainer: { flex: 1, marginLeft: 12 },
  productName: { fontWeight: 'bold', fontSize: 16 },
  productPrice: { fontSize: 14, marginTop: 4, opacity: 0.7 },
  quantityContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'transparent', 
    borderRadius: 25,
    borderWidth: 1,
    paddingHorizontal: 5,
    height: 40, 
  },
  qtyBtn: { 
    width: 30, 
    height: '100%', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  qtyBtnText: { 
    fontSize: 20, 
    fontWeight: 'bold', 
  },
  qtyText: { 
    marginHorizontal: 12, 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  summaryContainer: {
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  summaryLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  summaryLabel: { fontSize: 18, fontWeight: 'bold' },
  summaryTotal: { fontSize: 18, fontWeight: 'bold' },
  checkoutBtn: {
    backgroundColor: '#00aeff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

const lightStyles = StyleSheet.create({
  container: { backgroundColor: '#F8F8F8' },
  card: { backgroundColor: '#ffffff' },
  text: { color: '#000' }
});

const darkStyles = StyleSheet.create({
  container: { backgroundColor: '#1A1A1A' },
  card: { backgroundColor: '#222' },
  text: { color: '#FFF' }
});