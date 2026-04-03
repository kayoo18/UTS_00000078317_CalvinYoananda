import React, { useContext, useEffect, useRef } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@expo/vector-icons'; 

import { AppContext } from '../../context/AppContext';

const { width } = Dimensions.get('window');

const sliderItems = [
  { id: 's1', promo: 'Creamy', image: require('../../assets/images/Baba_Au_Rhum1.jpg') },
  { id: 's2', promo: 'Blueberry Special', image: require('../../assets/images/Blueberry_Custard1.jpg') },
  { id: 's3', promo: 'Holiday Edition', image: require('../../assets/images/Buche_de_Noel1.jpg') },
  { id: 's4', promo: 'Sweet Charlotte', image: require('../../assets/images/Charlotte1.jpg') },
  { id: 's5', promo: 'Fraisier Delight', image: require('../../assets/images/Fraisier1.jpg') },
  { id: 's6', promo: 'Opera Classic', image: require('../../assets/images/Opera_Cake1.jpg') },
];

const products = [
  { id: '1', name: 'Baba Au Rhum', price: 4.80, image: require('../../assets/images/Baba_Au_Rhum1.jpg') },
  { id: '2', name: 'Blueberry Custard', price: 4.20, image: require('../../assets/images/Blueberry_Custard1.jpg') },
  { id: '3', name: 'Opera Cake', price: 7.50, image: require('../../assets/images/Opera_Cake1.jpg') },
  { id: '4', name: 'Fraisier', price: 6.20, image: require('../../assets/images/Fraisier1.jpg') },
  { id: '5', name: 'Charlotte', price: 5.80, image: require('../../assets/images/Charlotte1.jpg') },
  { id: '6', name: 'Buche de Noel', price: 8.00, image: require('../../assets/images/Buche_de_Noel1.jpg') },
];

export default function HomeScreen() {
  const context = useContext(AppContext);
  // Tambahkan useRef untuk memastikan Swiper dapet akses instance-nya
  const swiperRef = useRef(null);

  if (!context) return null;
  const { isDarkMode, addToCart, addToWishlist, wishlist } = context;

  const theme = isDarkMode ? darkStyles : lightStyles;

  return (
    <ScrollView style={[styles.container, theme.container]}>
      {/* Fix Slider Section */}
      <View style={styles.sliderContainer}>
        <Swiper 
          ref={swiperRef}
          // PENTING: key harus unik agar dia refresh total saat data/halaman dimuat
          key={sliderItems.length + (isDarkMode ? 'dark' : 'light')} 
          style={styles.wrapper} 
          autoplay={true} 
          autoplayTimeout={4} 
          autoplayDirection={true}
          activeDotColor="#fff" 
          height={220}
          loop={true}
          // removeClippedSubviews={false} wajib untuk Web
          removeClippedSubviews={false} 
          // Agar tidak macet saat disentuh manual
          automaticallyAdjustContentInsets={true}
        >
          {sliderItems.map((item) => (
            <View key={item.id} style={styles.slide}>
              <Image source={item.image} style={styles.sliderImage} resizeMode="cover" />
              <View style={styles.promoBadge}>
                <Text style={styles.promoText}>{item.promo}</Text>
              </View>
            </View>
          ))}
        </Swiper>
      </View>

      <View style={styles.gridContainer}>
        {products.map((item) => {
          const isFavorited = wishlist.find((w) => w.id === item.id);

          return (
            <View key={item.id} style={[styles.card, theme.card]}>
              <Image source={item.image} style={styles.productImage} resizeMode="contain" />
              <View style={styles.infoContainer}>
                <Text style={[styles.productName, theme.text]}>{item.name}</Text>
                <Text style={[styles.productPrice, theme.text]}>
                  € {item.price.toFixed(2)}
                </Text>
                
                <View style={styles.actionButtons}>
                  <TouchableOpacity onPress={() => addToWishlist(item)}>
                    <Ionicons 
                      name={isFavorited ? "star" : "star-outline"} 
                      size={22} 
                      color={isFavorited ? "#00aeff" : "#888"} 
                    />
                  </TouchableOpacity>
                  
                  <TouchableOpacity onPress={() => addToCart(item)}>
                    <View style={styles.plusContainer}>
                      <Text style={styles.plusText}>+</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sliderContainer: { height: 220, marginBottom: 10 },
  wrapper: {},
  slide: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#000',
    overflow: 'hidden' 
  },
  sliderImage: { width: width, height: '100%' },
  promoBadge: { position: 'absolute', bottom: 20, left: 15, backgroundColor: 'rgba(255,255,255,0.7)', padding: 7, borderRadius: 2 },
  promoText: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  gridContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    paddingHorizontal: 8, 
    justifyContent: 'space-between' 
  },
  card: { 
    width: '49%', 
    borderRadius: 15, 
    padding: 10, 
    marginBottom: 10, 
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImage: { width: '100%', height: 120, marginBottom: 10 },
  infoContainer: { alignItems: 'flex-start', width: '100%' },
  productName: { fontWeight: 'bold', fontSize: 14 },
  productPrice: { fontSize: 14 },
  actionButtons: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    width: '100%', 
    marginTop: 10 
  },
  plusContainer: { 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    width: 28, 
    height: 28, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: '#ddd'
  },
  plusText: { 
    fontWeight: 'bold', 
    fontSize: 18, 
    lineHeight: 22, 
    textAlign: 'center',
    marginTop: -2 
  }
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