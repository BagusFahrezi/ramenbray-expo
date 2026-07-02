import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MenuItem } from '../types';
import { COLORS } from '../data/constants';
import { useApp } from '../context/AppContext';

interface MenuCardProps {
  item: MenuItem;
  isDark: boolean;
  onPress: () => void;
}

export default function MenuCard({ item, isDark, onPress }: MenuCardProps) {
  const { isFavorite, toggleFavorite, addToCart, showToast } = useApp();
  const fav = isFavorite(item.id);

  function formatPrice(price: number) {
    return 'Rp ' + price.toLocaleString('id-ID');
  }

  function handleAddToCart() {
    addToCart(item);
    showToast(`${item.icon} ${item.name} ditambahkan ke keranjang!`);
  }

  return (
    <TouchableOpacity
      style={[styles.card, isDark && styles.cardDark]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Favorite Button */}
      <TouchableOpacity
        style={styles.favBtn}
        onPress={() => {
          toggleFavorite(item.id);
          showToast(fav ? `Dihapus dari favorit` : `${item.name} ditambahkan ke favorit ❤️`);
        }}
      >
        <Text style={[styles.favIcon, fav && styles.favActive]}>
          {fav ? '❤️' : '🤍'}
        </Text>
      </TouchableOpacity>

      <View style={styles.cardInner}>
        {/* Icon */}
        <View style={[styles.iconBox, isDark && styles.iconBoxDark]}>
          <Text style={styles.icon}>{item.icon}</Text>
        </View>

        {/* Info */}
        <View style={styles.info}>
          <Text style={[styles.name, isDark && styles.nameDark]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={[styles.desc, isDark && styles.descDark]} numberOfLines={2}>
            {item.desc}
          </Text>
          <View style={styles.footer}>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
            <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
              <Text style={styles.addBtnText}>+ Tambah</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 16,
    marginBottom: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    position: 'relative',
  },
  cardDark: {
    backgroundColor: 'rgba(30,30,50,0.95)',
  },
  favBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
    padding: 4,
  },
  favIcon: {
    fontSize: 18,
    opacity: 0.5,
  },
  favActive: {
    opacity: 1,
  },
  cardInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: 'rgba(255,240,230,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconBoxDark: {
    backgroundColor: 'rgba(224,124,60,0.15)',
  },
  icon: {
    fontSize: 32,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 4,
    paddingRight: 28,
  },
  nameDark: {
    color: '#f0e6d3',
  },
  desc: {
    fontSize: 12,
    color: '#7a6a5a',
    lineHeight: 17,
    marginBottom: 8,
  },
  descDark: {
    color: '#c8a882',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  addBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
