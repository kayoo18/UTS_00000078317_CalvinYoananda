import React, { createContext, ReactNode, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

// 1. Definisikan tipe datanya supaya TypeScript tidak marah
interface AppContextType {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  cart: any[];
  addToCart: (product: any) => void;
  wishlist: any[];
  addToWishlist: (product: any) => void;
}

// 2. Export variable AppContext
export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  // Ambil tema bawaan dari sistem (Light/Dark) 
  const systemColorScheme = useColorScheme();
  
  // Set default state awal berdasarkan tema sistem
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');
  const [cart, setCart] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);

  // Effect untuk sinkronisasi otomatis saat tema sistem berubah (misal ganti mode di Chrome)
  useEffect(() => {
    setIsDarkMode(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const addToCart = (product: any) => {
    setCart((prevCart: any) => {
      // Cek apakah produk sudah ada di keranjang [cite: 48]
      const existingItem = prevCart.find((item: any) => item.id === product.id);
      if (existingItem) {
        // Jika ada, tambahkan jumlahnya (quantity) [cite: 48]
        return prevCart.map((item: any) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Jika belum ada, tambah produk baru dengan quantity 1 [cite: 45]
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const addToWishlist = (product: any) => {
    setWishlist((prevWishlist: any) => {
      // Logic Toggle: Jika sudah ada maka hapus, jika belum ada maka tambah 
      const isExist = prevWishlist.find((item: any) => item.id === product.id);
      if (isExist) {
        return prevWishlist.filter((item: any) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  return (
    <AppContext.Provider 
      value={{ 
        isDarkMode, 
        setIsDarkMode, 
        cart, 
        addToCart, 
        wishlist, 
        addToWishlist 
      }}
    >
      {children}
    </AppContext.Provider>
  );
};