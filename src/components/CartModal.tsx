import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, WHATSAPP_NUMBER } from '../data/constants';

interface CartModalProps {
  visible: boolean;
  onClose: () => void;
  isDark: boolean;
}

export default function CartModal({ visible, onClose, isDark }: CartModalProps) {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart, cartTotal, showToast } = useApp();

  function formatPrice(price: number) {
    return 'Rp ' + price.toLocaleString('id-ID');
  }

  async function handleOrder() {
    if (cart.length === 0) {
      showToast('Keranjang masih kosong!');
      return;
    }
    let message = '🍜 *ORDER RAMENBRAY* 🍜\n\n';
    message += 'Halo kak, saya mau pesan :)\n\n';
    cart.forEach(item => {
      message += `>> ${item.name} x${item.quantity} = ${formatPrice(item.price * item.quantity)}\n`;
    });
    message += `\n=====================\n`;
    message += `TOTAL: ${formatPrice(cartTotal)}\n`;
    message += `=====================\n\n`;
    message += 'Terima kasih sudah order! :* :)\n';
    message += 'Enjoy your ramen! :D\n';
    message += '- RamenBray Team -';

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Error', 'WhatsApp tidak tersedia di perangkat ini.');
    }
  }

  function handleClearCart() {
    Alert.alert(
      'Kosongkan Keranjang',
      'Yakin ingin menghapus semua item?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus Semua',
          style: 'destructive',
          onPress: () => {
            clearCart();
            showToast('Keranjang dikosongkan');
          },
        },
      ]
    );
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.sheet, isDark && styles.sheetDark]}>
          {/* Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, isDark && styles.titleDark]}>🛒 Keranjang</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeTxt}>✕</Text>
            </TouchableOpacity>
          </View>

          {cart.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>🛒</Text>
              <Text style={[styles.emptyText, isDark && styles.emptyTextDark]}>
                Keranjang masih kosong{'\n'}yuk tambah menu dulu!
              </Text>
            </View>
          ) : (
            <>
              <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
                {cart.map(item => (
                  <View key={item.id} style={[styles.cartItem, isDark && styles.cartItemDark]}>
                    <Text style={styles.cartIcon}>{item.icon}</Text>
                    <View style={styles.cartInfo}>
                      <Text style={[styles.cartName, isDark && styles.cartNameDark]} numberOfLines={1}>
                        {item.name}
                      </Text>
                      <Text style={styles.cartPrice}>{formatPrice(item.price)}</Text>
                    </View>
                    <View style={styles.qtyRow}>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(item.id)}>
                        <Text style={styles.qtyBtnTxt}>−</Text>
                      </TouchableOpacity>
                      <Text style={[styles.qty, isDark && styles.qtyDark]}>{item.quantity}</Text>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQty(item.id)}>
                        <Text style={styles.qtyBtnTxt}>+</Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => removeFromCart(item.id)}>
                      <Text style={styles.deleteTxt}>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>

              {/* Total */}
              <View style={[styles.totalRow, isDark && styles.totalRowDark]}>
                <Text style={[styles.totalLabel, isDark && styles.totalLabelDark]}>Total</Text>
                <Text style={styles.totalPrice}>{formatPrice(cartTotal)}</Text>
              </View>

              {/* Buttons */}
              <View style={styles.actions}>
                <TouchableOpacity style={styles.clearBtn} onPress={handleClearCart}>
                  <Text style={styles.clearBtnTxt}>Kosongkan</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.orderBtn} onPress={handleOrder}>
                  <Text style={styles.orderBtnTxt}>📱 Order via WhatsApp</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff9f0',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 40,
    maxHeight: '85%',
  },
  sheetDark: {
    backgroundColor: '#1a1a2e',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ddd',
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  titleDark: {
    color: '#f0e6d3',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeTxt: {
    fontSize: 14,
    color: '#666',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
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
  list: {
    paddingHorizontal: 16,
    maxHeight: 300,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    gap: 8,
  },
  cartItemDark: {
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  cartIcon: {
    fontSize: 24,
    width: 32,
  },
  cartInfo: {
    flex: 1,
  },
  cartName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  cartNameDark: {
    color: '#f0e6d3',
  },
  cartPrice: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnTxt: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 20,
  },
  qty: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textDark,
    minWidth: 20,
    textAlign: 'center',
  },
  qtyDark: {
    color: '#f0e6d3',
  },
  deleteBtn: {
    padding: 4,
  },
  deleteTxt: {
    fontSize: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(224,124,60,0.2)',
  },
  totalRowDark: {
    borderTopColor: 'rgba(224,124,60,0.3)',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  totalLabelDark: {
    color: '#f0e6d3',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  clearBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    alignItems: 'center',
  },
  clearBtnTxt: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  orderBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#25D366',
    alignItems: 'center',
  },
  orderBtnTxt: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
