import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MenuItem, CartItem } from '../types';

interface AppContextType {
  // Cart
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: number) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  // Favorites
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  // Dark mode
  isDark: boolean;
  toggleDark: () => void;
  // Toast
  toastMsg: string;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Load dari AsyncStorage saat mount
  useEffect(() => {
    (async () => {
      try {
        const savedCart = await AsyncStorage.getItem('ramenbray_cart');
        const savedFavs = await AsyncStorage.getItem('ramenbray_favorites');
        const savedDark = await AsyncStorage.getItem('ramenbray_darkmode');
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedFavs) setFavorites(JSON.parse(savedFavs));
        if (savedDark === 'true') setIsDark(true);
      } catch (_) {}
    })();
  }, []);

  // Simpan cart ke storage setiap kali berubah
  useEffect(() => {
    AsyncStorage.setItem('ramenbray_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    AsyncStorage.setItem('ramenbray_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    AsyncStorage.setItem('ramenbray_darkmode', String(isDark));
  }, [isDark]);

  const addToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart(prev => prev.filter(c => c.id !== id));
  }, []);

  const increaseQty = useCallback((id: number) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, quantity: c.quantity + 1 } : c));
  }, []);

  const decreaseQty = useCallback((id: number) => {
    setCart(prev => {
      const item = prev.find(c => c.id === id);
      if (!item) return prev;
      if (item.quantity <= 1) return prev.filter(c => c.id !== id);
      return prev.map(c => c.id === id ? { ...c, quantity: c.quantity - 1 } : c);
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }, []);

  const isFavorite = useCallback((id: number) => favorites.includes(id), [favorites]);

  const toggleDark = useCallback(() => setIsDark(prev => !prev), []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, increaseQty, decreaseQty, clearCart,
      cartTotal, cartCount,
      favorites, toggleFavorite, isFavorite,
      isDark, toggleDark,
      toastMsg, showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
