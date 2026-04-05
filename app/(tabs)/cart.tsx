import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

// ProjectUTS - Calvin Yoananda - 00000078317

export default function CartScreen() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { cart, addToCart, removeFromCart, clearCart, isDarkMode, history, setHistory } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  const dynamicColor = isDarkMode ? '#eee' : '#333';
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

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

    const newTransaction = {
      id: generateTransactionID(),
      date: new Date().toLocaleString('id-ID'),
      items: [...cart],
      total: totalPrice,
    };

    setHistory([newTransaction, ...history]);
    clearCart();

    Alert.alert(
      "Checkout Berhasil",
      `ID Transaksi: ${newTransaction.id}\nPesanan kamu sedang disiapkan!`,
      [{ text: "OK" }]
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

      {/* Bagian Summary dengan Detail Produk */}
      <View style={[styles.summaryContainer, theme.card]}>
        {cart.length > 0 && (
          <View style={styles.orderSummaryList}>
            <Text style={[styles.orderSummaryTitle, theme.text]}>Order Summary:</Text>
            {cart.map((item) => (
              <View key={item.id} style={styles.summaryItemRow}>
                <Text style={[styles.summaryItemName, theme.text]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.summaryItemQty, theme.text]}>x{item.quantity}</Text>
              </View>
            ))}
            <View style={[styles.summaryDivider, { backgroundColor: isDarkMode ? '#444' : '#eee' }]} />
          </View>
        )}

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
  qtyBtnText: { fontSize: 20, fontWeight: 'bold' },
  qtyText: { marginHorizontal: 12, fontWeight: 'bold', fontSize: 16 },
  
  summaryContainer: {
    padding: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  // Style Baru untuk List Ringkasan
  orderSummaryList: {
    marginBottom: 15,
  },
  orderSummaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    opacity: 0.6,
  },
  summaryItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  summaryItemName: { fontSize: 14, flex: 1 },
  summaryItemQty: { fontSize: 14, fontWeight: 'bold', marginLeft: 10 },
  summaryDivider: { height: 1, marginVertical: 12 },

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