import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, Animated, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../../context/AppContext';

export default function WishlistScreen() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { wishlist, addToCart, addToWishlist, isDarkMode } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  // Render Tombol Hapus (Muncul saat swipe ke KANAN)
  const renderRightActions = (id: string) => {
    return (
      <View style={[styles.deleteBox, { backgroundColor: '#ff0000' }]}>
        <Ionicons name="trash-outline" size={30} color="white" />
        <Text style={styles.actionText}>Delete</Text>
      </View>
    );
  };

  // Render Tombol Add to Cart (Muncul saat swipe ke KIRI)
  const renderLeftActions = (item: any) => {
    return (
      <View style={[styles.cartBox, { backgroundColor: '#00aeff' }]}>
        <Ionicons name="cart-outline" size={30} color="white" />
        <Text style={styles.actionText}>To Cart</Text>
      </View>
    );
  };

  const handleAction = (item: any, type: 'cart' | 'delete') => {
    if (type === 'cart') {
      addToCart(item); // Masukkan ke keranjang
    }
    addToWishlist(item); // Karena fungsi kita toggle, ini akan menghapusnya dari wishlist
  };

  return (
    <GestureHandlerRootView style={[styles.container, theme.container]}>
      {wishlist.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={80} color={isDarkMode ? '#555' : '#ccc'} />
          <Text style={[styles.emptyText, theme.text]}>Wishlist kamu masih kosong</Text>
        </View>
      ) : (
        <View style={styles.listContainer}>
          {wishlist.map((item) => (
            <Swipeable
              key={item.id}
              renderLeftActions={() => renderLeftActions(item)}
              renderRightActions={() => renderRightActions(item.id)}
              onSwipeableLeftOpen={() => handleAction(item, 'cart')}
              onSwipeableRightOpen={() => handleAction(item, 'delete')}
            >
              <View style={[styles.card, theme.card]}>
                <Image source={item.image} style={styles.image} resizeMode="contain" />
                <View style={styles.info}>
                  <Text style={[styles.name, theme.text]}>{item.name}</Text>
                  <Text style={[styles.price, theme.text]}>€ {item.price.toFixed(2)}</Text>
                </View>
                <Ionicons name="chevron-back-outline" size={20} color="#888" />
              </View>
            </Swipeable>
          ))}
        </View>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContainer: { paddingVertical: 10 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 10, fontSize: 16, opacity: 0.6 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: { width: 70, height: 70, borderRadius: 8 },
  info: { flex: 1, marginLeft: 15 },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 14, marginTop: 4 },
  deleteBox: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: '85%', // Menyesuaikan agar garis pemisah antar kartu tetap ada
    marginVertical: 5,
    borderRadius: 12,
  },
  cartBox: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: '85%',
    marginVertical: 5,
    borderRadius: 12,
  },
  actionText: { color: 'white', fontWeight: 'bold', fontSize: 12, marginTop: 4 }
});

const lightStyles = StyleSheet.create({
  container: { backgroundColor: '#ebebeb' },
  card: { backgroundColor: '#ffffff' },
  text: { color: '#000' }
});

const darkStyles = StyleSheet.create({
  container: { backgroundColor: '#1A1A1A' },
  card: { backgroundColor: '#333' },
  text: { color: '#FFF' }
});