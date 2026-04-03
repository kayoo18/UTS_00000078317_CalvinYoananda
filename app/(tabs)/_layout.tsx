import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import React, { useContext } from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Link } from 'expo-router'; // PENTING: Tambahkan ini untuk navigasi
import { AppContext } from '../../context/AppContext';

// Komponen Custom untuk isi Sidebar
function CustomDrawerContent(props: any) {
  const { isDarkMode, setIsDarkMode } = props;

  return (
    <DrawerContentScrollView {...props}>
      {/* 1. Nama Toko Café Lutece di paling atas */}
      <View style={styles.drawerHeader}>
        <Text style={[styles.drawerTitle, { color: isDarkMode ? '#FFF' : '#000' }]}>
          Café Lutece
        </Text>
      </View>

      {/* 2. Garis Tipis Pemisah */}
      <View style={[styles.separator, { backgroundColor: isDarkMode ? '#555' : '#DDD' }]} />

      {/* 3. Daftar Navigasi (Home, Wishlist, dll) */}
      <DrawerItemList {...props} />

      {/* 4. Switch Dark Theme di bagian bawah list */}
      <View style={styles.themeToggleContainer}>
        <Text style={{ color: isDarkMode ? '#FFF' : '#000' }}>Dark Theme</Text>
        <Switch 
          value={isDarkMode} 
          onValueChange={(value) => setIsDarkMode(value)} 
        />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { isDarkMode, setIsDarkMode, cart } = context;

  // Menghitung total item unik di keranjang untuk badge
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Drawer
      // Menggunakan komponen custom yang baru dibuat
      drawerContent={(props) => (
        <CustomDrawerContent 
          {...props} 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode} 
        />
      )}
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: isDarkMode ? '#333' : '#F8F8F8' },
        headerTitleStyle: { color: isDarkMode ? '#FFF' : '#000' },
        headerTintColor: isDarkMode ? '#FFF' : '#000',
        drawerStyle: {
          backgroundColor: isDarkMode ? '#333' : '#FFF',
          width: 280,
        },
        // Menyesuaikan warna teks label menu agar terlihat di Dark Mode
        drawerLabelStyle: {
          color: isDarkMode ? '#FFF' : '#000',
        },
        headerTitle: "Café Lutece",
        headerRight: () => (
          /* PENTING: Gunakan Link ke /cart supaya tombol bisa diklik */
          <Link href="/cart" asChild>
            <TouchableOpacity style={{ marginRight: 20 }}>
              <Ionicons name="cart-outline" size={28} color={isDarkMode ? '#FFF' : '#000'} />
              {cartCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </Link>
        ),
      }}
    >
      {/* Definisi Screen Navigasi */}
      <Drawer.Screen 
        name="index" 
        options={{ 
          drawerLabel: 'Home', 
          title: 'U-Shop',
          drawerIcon: ({size}) => <Ionicons name="home-outline" size={size} color={isDarkMode ? '#FFF' : '#000'} />
        }} 
      />
      <Drawer.Screen 
        name="wishlist" 
        options={{ 
          drawerLabel: 'Wishlist', 
          title: 'Wishlist',
          drawerIcon: ({size}) => <Ionicons name="star-outline" size={size} color={isDarkMode ? '#FFF' : '#000'} />
        }} 
      />
      <Drawer.Screen 
        name="history" 
        options={{ 
          drawerLabel: 'History', 
          title: 'History',
          drawerIcon: ({size}) => <Ionicons name="time-outline" size={size} color={isDarkMode ? '#FFF' : '#000'} />
        }} 
      />
      <Drawer.Screen 
        name="profile" 
        options={{ 
          drawerLabel: 'Profile', 
          title: 'Profile',
          drawerIcon: ({size}) => <Ionicons name="person-outline" size={size} color={isDarkMode ? '#FFF' : '#000'} />
        }} 
      />
      
      {/* Halaman Cart (sebelumnya explore) disembunyikan dari list Drawer tapi tetap bisa diakses lewat Navbar */}
      <Drawer.Screen 
        name="cart" 
        options={{ 
          drawerItemStyle: { display: 'none' },
          title: 'Shopping Cart'
        }} 
      />

      {/* Jika file explore.tsx masih ada, sembunyikan juga atau hapus jika tidak dipakai */}
      <Drawer.Screen name="explore" options={{ drawerItemStyle: { display: 'none' } }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerHeader: {
    padding: 20,
    paddingTop: 10,
    alignItems: 'flex-start',
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  separator: {
    height: 1,
    marginHorizontal: 15,
    marginBottom: 10,
  },
  themeToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
  },
  badge: {
    position: 'absolute', right: -6, top: -3,
    backgroundColor: 'red', borderRadius: 10,
    width: 18, height: 18, justifyContent: 'center', alignItems: 'center',
  },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
});