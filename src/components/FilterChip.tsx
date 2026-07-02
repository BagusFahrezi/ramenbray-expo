import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../data/constants';
import { Category } from '../types';

interface FilterChipProps {
  label: string;
  value: Category;
  active: boolean;
  isDark: boolean;
  onPress: () => void;
}

export default function FilterChip({ label, active, isDark, onPress }: FilterChipProps) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        isDark && styles.chipDark,
        active && styles.chipActive,
      ]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Text style={[
        styles.label,
        isDark && styles.labelDark,
        active && styles.labelActive,
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(255,215,190,0.5)',
    marginRight: 8,
  },
  chipDark: {
    backgroundColor: 'rgba(30,30,50,0.6)',
    borderColor: 'rgba(224,124,60,0.3)',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7a6a5a',
  },
  labelDark: {
    color: '#c8a882',
  },
  labelActive: {
    color: '#fff',
  },
});
