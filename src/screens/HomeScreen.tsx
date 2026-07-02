import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '../context/AppContext';
import { MENU_DATA } from '../data/menuData';
import { COLORS } from '../data/constants';
import { MenuItem, Category } from '../types';
import MenuCard from '../components/MenuCard';
import FilterChip from '../components/FilterChip';
import MenuDetailModal from '../components/MenuDetailModal';
import CartModal from '../components/CartModal';
import Toast from '../components/Toast';

const FILTERS: { label: string; value: Category }[] = [
  { label: 'semua', value: 'all' },
  { label: 'ramen 🍜', value: 'ramen' },
  { label: 'snack 🍗', value: 'snack' },
  { label: 'drink 🧋', value: 'drink' },
  { label: '❤️ favorit', value: 'favorit' },
];

export default function HomeScreen() {
  const { isDark, toggleDark, cartCount, favorites } = useApp();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showCart, setShowCart] = useState(false);

  const filtered = useMemo(() => {
    let data = MENU_DATA;
    if (activeFilter === 'favorit') {
      data = data.filter(item => favorites.includes(item.id));
    } else if (activeFilter !== 'all') {
      data = data.filter(item => item.category === activeFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        item =>
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q)
      );
    }
    return data;
  }, [activeFilter, search, favorites]);

  const bgColors: [string, string] = isDark
    ? ['#1a1a2e', '#16213e']
    : ['#fff9f0', '#ffe6d5'];

  return (
    <LinearGradient colors={bgColors} style={styles.gradient}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor="transparent"
          translucent
        />

        <FlatList
          data={filtered}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              {/* HERO */}
              <View style={styles.hero}>
                <View style={styles.headerActions}>
                  <TouchableOpacity style={[styles.iconBtn, isDark && styles.iconBtnDark]} onPress={toggleDark}>
                    <Ionicons name={isDark ? 'sunny' : 'moon'} size={20} color={COLORS.primaryDark} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.iconBtn, isDark && styles.iconBtnDark]}
                    onPress={() => setShowCart(true)}
                  >
                    <Ionicons name="cart-outline" size={20} color={COLORS.primaryDark} />
                    {cartCount > 0 && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeTxt}>{cartCount > 99 ? '99+' : cartCount}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </View>

                <View style={[styles.brandIconBox, isDark && styles.brandIconBoxDark]}>
                  <Text style={styles.brandIconText}>🍜</Text>
                </View>
                <Text style={styles.brandName}>ramenbray.</Text>
                <Text style={[styles.tagline, isDark && styles.taglineDark]}>soul in a bowl ✨</Text>
              </View>

              {/* SEARCH */}
              <View style={[styles.searchBox, isDark && styles.searchBoxDark]}>
                <Ionicons name="search" size={18} color={isDark ? '#c8a882' : '#b97f5a'} />
                <TextInput
                  style={[styles.searchInput, isDark && styles.searchInputDark]}
                  placeholder="cari ramen favoritmu..."
                  placeholderTextColor={isDark ? '#7a6a5a' : '#c8a882'}
                  value={search}
                  onChangeText={setSearch}
                />
                {search.length > 0 && (
                  <TouchableOpacity onPress={() => setSearch('')}>
                    <Ionicons name="close-circle" size={18} color={isDark ? '#c8a882' : '#b97f5a'} />
                  </TouchableOpacity>
                )}
              </View>

              {/* FILTER */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterScroll}
                contentContainerStyle={styles.filterContent}
              >
                {FILTERS.map(f => (
                  <FilterChip
                    key={f.value}
                    label={f.label}
                    value={f.value}
                    active={activeFilter === f.value}
                    isDark={isDark}
                    onPress={() => setActiveFilter(f.value)}
                  />
                ))}
              </ScrollView>

              {/* Section title */}
              <Text style={[styles.sectionTitle, isDark && styles.sectionTitleDark]}>
                {activeFilter === 'all' ? 'semua menu' : activeFilter === 'favorit' ? 'menu favorit' : activeFilter}
                {'  '}
                <Text style={styles.sectionCount}>{filtered.length} item</Text>
              </Text>

              {/* Empty state */}
              {filtered.length === 0 && (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyIcon}>🍜</Text>
                  <Text style={[styles.emptyText, isDark && styles.emptyTextDark]}>
                    {activeFilter === 'favorit'
                      ? 'Belum ada favorit\ntambahkan menu favoritmu!'
                      : 'Menu tidak ditemukan\ncoba kata kunci lain'}
                  </Text>
                </View>
              )}
            </>
          }
          renderItem={({ item }) => (
            <MenuCard
              item={item}
              isDark={isDark}
              onPress={() => setSelectedItem(item)}
            />
          )}
          ListFooterComponent={
            <Text style={[styles.footer, isDark && styles.footerDark]}>
              made with ❤️ by ramenbray team
            </Text>
          }
        />

        {/* Floating Cart Button */}
        {cartCount > 0 && (
          <TouchableOpacity
            style={styles.floatingCart}
            onPress={() => setShowCart(true)}
            activeOpacity={0.9}
          >
            <Text style={styles.floatingCartTxt}>🛒 {cartCount} item · Lihat Keranjang</Text>
          </TouchableOpacity>
        )}

        {/* Toast */}
        <Toast />

        {/* Modals */}
        <MenuDetailModal
          item={selectedItem}
          visible={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          isDark={isDark}
        />
        <CartModal
          visible={showCart}
          onClose={() => setShowCart(false)}
          isDark={isDark}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },

  // Hero
  hero: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
    position: 'relative',
  },
  headerActions: {
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    gap: 10,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconBtnDark: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeTxt: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  brandIconBox: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  brandIconBoxDark: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  brandIconText: {
    fontSize: 38,
  },
  brandName: {
    fontSize: 34,
    fontWeight: '800',
    color: COLORS.primaryDeep,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  taglineDark: {
    color: '#c8a882',
  },

  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.75)',
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,215,190,0.5)',
    marginBottom: 16,
  },
  searchBoxDark: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderColor: 'rgba(224,124,60,0.2)',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textDark,
    padding: 0,
  },
  searchInputDark: {
    color: '#f0e6d3',
  },

  // Filter
  filterScroll: {
    marginBottom: 16,
  },
  filterContent: {
    paddingRight: 4,
  },

  // Section
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 12,
    textTransform: 'capitalize',
  },
  sectionTitleDark: {
    color: '#f0e6d3',
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '400',
    color: COLORS.textMuted,
  },

  // Empty
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyIcon: {
    fontSize: 52,
    marginBottom: 14,
  },
  emptyText: {
    fontSize: 14,
    color: '#9a8a7a',
    textAlign: 'center',
    lineHeight: 22,
  },
  emptyTextDark: {
    color: '#c8a882',
  },

  // Floating Cart
  floatingCart: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 36 : 24,
    left: 24,
    right: 24,
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  floatingCartTxt: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  // Footer
  footer: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 11,
    color: COLORS.textMutedLight,
    fontWeight: '500',
  },
  footerDark: {
    color: '#7a5a40',
  },
});
