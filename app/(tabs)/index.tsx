import React, { useContext } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-swiper';

import { AppContext } from '../../context/AppContext';

const { width } = Dimensions.get('window');

// 1. Data Khusus Slider (Gambar Banner Landscape)
const sliderItems = [
  { id: 's1', promo: 'Krim 50% off', image: require('../../assets/images/Baba_Au_Rhum1.jpg') },
  { id: 's2', promo: 'Blueberry Special', image: require('../../assets/images/Blueberry_Custard1.jpg') },
  { id: 's3', promo: 'Holiday Edition', image: require('../../assets/images/Buche_de_Noel1.jpg') },
  { id: 's4', promo: 'Sweet Charlotte', image: require('../../assets/images/Charlotte1.jpg') },
  { id: 's5', promo: 'Fraisier Delight', image: require('../../assets/images/Fraisier1.jpg') },
  { id: 's6', promo: 'Opera Classic', image: require('../../assets/images/Opera_Cake1.jpg') },
];

// 2. Data Produk untuk Grid (Gambar 1:1)
const products = [
  { id: '1', name: 'Baba Au Rhum', price: 19000, image: require('../../assets/images/Baba_Au_Rhum.jpg') },
  { id: '2', name: 'Blueberry Custard', price: 29000, image: require('../../assets/images/Blueberry_Custard.jpg') },
  { id: '3', name: 'Opera Cake', price: 70000, image: require('../../assets/images/Opera_Cake.jpg') },
  { id: '4', name: 'Fraisier', price: 19000, image: require('../../assets/images/Fraisier.jpg') },
  { id: '5', name: 'Charlotte', price: 19000, image: require('../../assets/images/Charlotte.jpg') },
  { id: '6', name: 'Buche de Noel', price: 19000, image: require('../../assets/images/Buche_de_Noel.jpg') },
];

export default function HomeScreen() {
  const context = useContext(AppContext);
  
  if (!context) return null;
  const { isDarkMode, addToCart, addToWishlist } = context;

  const theme = isDarkMode ? darkStyles : lightStyles;

  return (
    <ScrollView style={[styles.container, theme.container]}>
      {/* Slider Section - Menggunakan gambar khusus sliderItems  */}
      <View style={styles.sliderContainer}>
        <Swiper 
          style={styles.wrapper} 
          autoplay 
          activeDotColor="#fff"
          height={220}
        >
          {sliderItems.map((item) => (
            <View key={item.id} style={styles.slide}>
              {/* resizeMode="cover" agar gambar memenuhi lebar slider tanpa gap  */}
              <Image source={item.image} style={styles.sliderImage} resizeMode="cover" />
              <View style={styles.promoBadge}>
                <Text style={styles.promoText}>{item.promo}</Text>
              </View>
            </View>
          ))}
        </Swiper>
      </View>

      {/* Product List - Grid View sesuai Figure 2 [cite: 26] */}
      <View style={styles.gridContainer}>
        {products.map((item) => (
          <View key={item.id} style={[styles.card, theme.card]}>
            <Image source={item.image} style={styles.productImage} resizeMode="contain" />
            <View style={styles.infoContainer}>
              <Text style={[styles.productName, theme.text]}>{item.name}</Text>
              <Text style={[styles.productPrice, theme.text]}>Rp{item.price.toLocaleString()}</Text>
              
              <View style={styles.actionButtons}>
                {/* Tombol Star untuk Wishlist [cite: 30] */}
                <TouchableOpacity onPress={() => addToWishlist(item)}>
                  <Text style={styles.iconBtn}>⭐</Text>
                </TouchableOpacity>
                
                {/* Tombol Plus untuk Cart [cite: 29] */}
                <TouchableOpacity onPress={() => addToCart(item)}>
                  <View style={styles.plusContainer}>
                    <Text style={styles.plusText}>+</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sliderContainer: { height: 220, marginBottom: 10 },
  wrapper: {},
  slide: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  sliderImage: { width: '100%', height: '100%' },
  promoBadge: { position: 'absolute', bottom: 20, left: 15, backgroundColor: 'rgba(255,255,255,0.7)', padding: 5, borderRadius: 5 },
  promoText: { fontSize: 22, fontWeight: 'bold', color: '#000' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', padding: 5, justifyContent: 'space-between' },
  card: { width: '48%', borderRadius: 15, padding: 10, marginBottom: 15, elevation: 3 },
  productImage: { width: '100%', height: 120, marginBottom: 10 },
  infoContainer: { alignItems: 'flex-start', width: '100%' },
  productName: { fontWeight: 'bold', fontSize: 14 },
  productPrice: { fontSize: 12 },
  actionButtons: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 8 },
  iconBtn: { fontSize: 18 },
  plusContainer: { backgroundColor: '#fff', borderRadius: 10, width: 26, height: 26, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#ddd' },
  plusText: { fontWeight: 'bold', fontSize: 16 }
});

const lightStyles = StyleSheet.create({
  container: { backgroundColor: '#00E5FF' }, // Cyan [cite: 97]
  card: { backgroundColor: '#FFFFFF' },
  text: { color: '#000' }
});

const darkStyles = StyleSheet.create({
  container: { backgroundColor: '#424242' }, // Dark Gray [cite: 96]
  card: { backgroundColor: '#757575' },
  text: { color: '#FFF' }
});