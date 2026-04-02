if (typeof setImmediate === 'undefined') {
  global.setImmediate = ((fn: any) => setTimeout(fn, 0)) as any;
}

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useContext } from 'react';

// 1. Import Provider dan Context yang sudah kita buat
import { AppProvider, AppContext } from '../context/AppContext'; 

export const unstable_settings = {
  anchor: '(tabs)',
};

// Kita buat komponen wrapper agar bisa menggunakan useContext di dalam ThemeProvider
function RootLayoutContent() {
  const context = useContext(AppContext);
  
  // Default ke light jika context belum load
  const isDark = context?.isDarkMode ?? false;

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style={isDark ? "light" : "dark"} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    /* 2. Bungkus seluruh aplikasi dengan AppProvider sesuai instruksi UTS [cite: 22] */
    <AppProvider>
      <RootLayoutContent />
    </AppProvider>
  );
}