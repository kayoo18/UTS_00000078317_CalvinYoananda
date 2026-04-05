import React, { createContext, ReactNode, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

// ProjectUTS - Calvin Yoananda - 00000078317

// 1. Definisikan tipe datanya agar fungsi baru terdaftar
interface AppContextType {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  cart: any[];
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void; // Fungsi baru untuk tombol minus
  clearCart: () => void;                      // Fungsi baru untuk checkout
  wishlist: any[];
  addToWishlist: (product: any) => void;
  history: any[];                             // Persiapan untuk fitur History
  setHistory: (val: any) => void;
}

// 2. Export variable AppContext
export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const systemColorScheme = useColorScheme();
  
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');
  const [cart, setCart] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]); // State untuk menyimpan riwayat transaksi

  useEffect(() => {
    setIsDarkMode(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  // Fungsi Tambah ke Cart (atau Tambah Quantity)
  const addToCart = (product: any) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Fungsi Kurang Quantity (Hapus jika 0)
  const removeFromCart = (productId: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        // Jika masih lebih dari 1, kurangi jumlahnya
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      // Jika jumlahnya 1 lalu diklik minus, hapus dari list
      return prevCart.filter((item) => item.id !== productId);
    });
  };

  // Fungsi Kosongkan Keranjang setelah Checkout
  const clearCart = () => {
    setCart([]);
  };

  const addToWishlist = (product: any) => {
    setWishlist((prevWishlist) => {
      const isExist = prevWishlist.find((item) => item.id === product.id);
      if (isExist) {
        return prevWishlist.filter((item) => item.id !== product.id);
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
        removeFromCart, 
        clearCart,
        wishlist, 
        addToWishlist,
        history,
        setHistory
      }}
    >
      {children}
    </AppContext.Provider>
  );
};