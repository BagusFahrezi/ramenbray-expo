import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { MenuItem } from '../types';
import { COLORS } from '../data/constants';
import { useApp } from '../context/AppContext';

interface MenuDetailModalProps {
  item: MenuItem | null;
  visible: boolean;
  onClose: () => void;
  isDark: boolean;
}

export default function MenuDetailModal({ item, visible, onClose, isDark }: MenuDetailModalProps) {
  const { addToCart, toggleFavorite, isFavorite, showToast } = useApp();

  if (!item) return null;

  const fav = isFavorite(item.id);

  function formatPrice(price: number) {
    return 'Rp ' + price.toLocaleString('id-ID');
  }

  function handleAdd() {
    addToCart(item!);
    showToast(`${item!.icon} ${item!.name} ditambahkan ke keranjang!`);
    onClose();
  }

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modal, isDark && styles.modalDark]}>
          {/* Close button */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeTxt}>✕</Text>
          </TouchableOpacity>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Icon */}
            <View style={[styles.iconWrap, isDark && styles.iconWrapDark]}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            {/* Category badge */}
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeTxt}>
                  {item.category === 'ramen' ? '🍜 ramen'
                    : item.category === 'snack' ? '🍗 snack'
                    : '🧋 drink'}
                </Text>
              </View>
            </View>

            {/* Name */}
            <Text style={[styles.name, isDark && styles.nameDark]}>{item.name}</Text>

            {/* Price */}
            <Text style={styles.price}>{formatPrice(item.price)}</Text>

            {/* Description */}
            <Text style={[styles.desc, isDark && styles.descDark]}>{item.desc}</Text>
          </ScrollView>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.favBtn, fav && styles.favBtnActive]}
              onPress={() => {
                toggleFavorite(item.id);
                showToast(fav ? 'Dihapus dari favorit' : `${item.name} ditambahkan ke favorit ❤️`);
              }}
            >
              <Text style={styles.favBtnTxt}>{fav ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Text style={styles.addBtnTxt}>+ Tambah ke Keranjang</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: '#fff9f0',
    borderRadius: 24,
    width: '100%',
    maxHeight: '80%',
    padding: 24,
  },
  modalDark: {
    backgroundColor: '#1e1e32',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  closeTxt: {
    fontSize: 14,
    color: '#666',
  },
  iconWrap: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: 'rgba(255,240,230,0.9)',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  iconWrapDark: {
    backgroundColor: 'rgba(224,124,60,0.15)',
  },
  icon: {
    fontSize: 52,
  },
  badgeRow: {
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: 'rgba(224,124,60,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeTxt: {
    fontSize: 12,
    color: COLORS.primaryDark,
    fontWeight: '600',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 6,
  },
  nameDark: {
    color: '#f0e6d3',
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 14,
  },
  desc: {
    fontSize: 14,
    color: '#7a6a5a',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 20,
  },
  descDark: {
    color: '#c8a882',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  favBtn: {
    width: 50,
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(224,124,60,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favBtnActive: {
    backgroundColor: 'rgba(224,60,60,0.08)',
    borderColor: '#e04c4c',
  },
  favBtnTxt: {
    fontSize: 20,
  },
  addBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnTxt: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
