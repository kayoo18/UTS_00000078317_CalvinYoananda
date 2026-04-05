import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useContext } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppContext } from '../../context/AppContext';

// ProjectUTS - Calvin Yoananda - 00000078317

export default function ProfileScreen() {
  const router = useRouter();
  const context = useContext(AppContext);
  if (!context) return null;

  const { isDarkMode } = context;
  const theme = isDarkMode ? darkStyles : lightStyles;

  return (
    <ScrollView style={[styles.container, theme.container]}>
      {/* 1. Bagian Banner Landscape */}
      <View style={styles.bannerContainer}>
        <Image 
          source={require('../../assets/images/PB.jpg')} // Ganti dengan file banner kamu
          style={styles.bannerImage} 
        />
        {/* Overlay gelap sedikit biar mewah */}
        <View style={styles.bannerOverlay} />
      </View>

      {/* 2. Kartu Profil */}
      <View style={[styles.profileCard, theme.card]}>
        {/* Foto Profil dengan Stroke Putih (Overlap ke Banner) */}
        <View style={styles.avatarWrapper}>
          <Image 
            source={require('../../assets/images/Calvin.jpg')} // Ganti dengan file foto kamu
            style={styles.avatarImage} 
          />
        </View>

        {/* Informasi Nama & NIM (Rata Tengah) */}
        <View style={styles.infoContainer}>
          <Text style={[styles.nameText, theme.text]}>Calvin Yoananda</Text>
          <Text style={[styles.nimText, theme.text]}>00000078317</Text>
          
          <View style={[styles.badge, { backgroundColor: isDarkMode ? '#333' : '#e6f7ff' }]}>
            <Text style={[styles.badgeText, { color: '#00aeff' }]}>Informatics Student</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* 3. Tombol Back di Bawah */}
        <TouchableOpacity 
          style={[styles.backBtn, { borderColor: isDarkMode ? '#444' : '#ddd' }]} 
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={isDarkMode ? '#FFF' : '#333'} />
          <Text style={[styles.backBtnText, theme.text]}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bannerContainer: { height: 180, width: '100%' },
  bannerImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  bannerOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.2)' },
  
  profileCard: {
    marginTop: -50, // Menarik kartu ke atas biar overlap banner
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 50
  },
  avatarWrapper: {
    marginTop: -80, // Menarik foto lebih tinggi lagi
    padding: 5,
    backgroundColor: 'white', // Ini stroke putihnya
    borderRadius: 75,
    elevation: 5,
  },
  avatarImage: { width: 120, height: 120, borderRadius: 60 },
  
  infoContainer: { alignItems: 'center', marginTop: 15, width: '100%' },
  nameText: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  nimText: { fontSize: 16, opacity: 0.6, marginTop: 5, textAlign: 'center' },
  
  badge: {
    marginTop: 15,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: { fontWeight: '600', fontSize: 12 },
  
  divider: { height: 1, width: '100%', backgroundColor: '#eee', marginVertical: 25, opacity: 0.1 },
  
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 15,
    borderWidth: 1,
    width: '100%',
  },
  backBtnText: { marginLeft: 10, fontWeight: 'bold', fontSize: 16 },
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