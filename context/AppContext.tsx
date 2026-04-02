import React, { createContext, ReactNode, useState } from 'react';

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
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

const addToCart = (product: any) => {
  setCart((prevCart: any) => {
    // Cek apakah produk sudah ada di keranjang
    const existingItem = prevCart.find((item: any) => item.id === product.id);
    if (existingItem) {
      // Jika ada, tambahkan jumlahnya (quantity)
      return prevCart.map((item: any) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    // Jika belum ada, tambah produk baru dengan quantity 1
    return [...prevCart, { ...product, quantity: 1 }];
  });
};

const addToWishlist = (product: any) => {
  setWishlist((prevWishlist: any) => {
    // Cek agar tidak ada produk duplikat di wishlist
    if (prevWishlist.find((item: any) => item.id === product.id)) return prevWishlist;
    return [...prevWishlist, product];
  });
};

  return (
    <AppContext.Provider value={{ isDarkMode, setIsDarkMode, cart, addToCart, wishlist, addToWishlist }}>
      {children}
    </AppContext.Provider>
  );
};