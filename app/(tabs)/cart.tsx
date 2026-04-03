import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function CartScreen() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { cart, addToCart, removeFromCart, clearCart, isDarkMode } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  // Variabel warna dinamis untuk Stroke dan Simbol
  const dynamicColor = isDarkMode ? '#eee' : '#333';

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert("Oops!", "Keranjang kamu masih kosong.");
      return;
    }
    Alert.alert(
      "Checkout Berhasil",
      "Pesanan kamu sedang disiapkan!",
      [{ text: "OK", onPress: () => clearCart() }]
    );
  };

  return (
    <View style={[styles.container, theme.container]}>
      <ScrollView style={{ flex: 1 }}>
        {cart.map((item) => (
          <View key={item.id} style={[styles.cartBar, theme.card, { borderBottomColor: isDarkMode ? '#333' : '#eee' }]}>
            <Image source={item.image} style={styles.productImage} resizeMode="contain" />
            
            <View style={styles.infoContainer}>
              <Text style={[styles.productName, theme.text]}>{item.name}</Text>
              <Text style={[styles.productPrice, theme.text]}>€ {(item.price * item.quantity).toFixed(2)}</Text>
            </View>

            {/* View ini sekarang punya borderColor yang dinamis */}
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
        ))}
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