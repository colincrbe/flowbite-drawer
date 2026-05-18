import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { FoodItem as FoodItemType, StorageLocation } from '../types';
import { Colors } from '../constants/colors';

interface FoodItemProps {
  item: FoodItemType;
  onPress?: () => void;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
export function getDaysUntilExpiry(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(dateStr);
  expiry.setHours(0, 0, 0, 0);
  return Math.round((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatExpiryDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getExpiryLabel(days: number): { text: string; color: string } {
  if (days < 0) return { text: 'Expiré', color: Colors.errorRed };
  if (days === 0) return { text: "Aujourd'hui", color: Colors.warningOrange };
  if (days === 1) return { text: 'Demain', color: Colors.warningOrange };
  if (days <= 3) return { text: `${days}j`, color: Colors.warningOrange };
  return { text: `${days}j`, color: Colors.successGreen };
}

function getDotColor(days: number): string {
  if (days < 0) return Colors.errorRed;
  if (days <= 3) return Colors.warningOrange;
  return Colors.successGreen;
}

function getLocationIcon(location: StorageLocation) {
  if (location === 'congelateur') {
    return {
      bgColor: '#D4F5E4',
      iconComponent: (
        <MaterialCommunityIcons name="snowflake" size={24} color="#22C55E" />
      ),
    };
  }
  // refrigerateur and garde_manger
  return {
    bgColor: '#FFECD9',
    iconComponent: (
      <MaterialCommunityIcons name="fridge-outline" size={24} color="#F97316" />
    ),
  };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function FoodItemCard({ item, onPress }: FoodItemProps) {
  const days = getDaysUntilExpiry(item.expiryDate);
  const expiryLabel = getExpiryLabel(days);
  const dotColor = getDotColor(days);
  const locationIcon = getLocationIcon(item.storageLocation);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {/* Left icon */}
      <View style={[styles.iconContainer, { backgroundColor: locationIcon.bgColor }]}>
        {locationIcon.iconComponent}
      </View>

      {/* Item details */}
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.date}>{formatExpiryDate(item.expiryDate)}</Text>
      </View>

      {/* Right: expiry indicator */}
      <View style={styles.expiryContainer}>
        <Text style={[styles.expiryText, { color: expiryLabel.color }]}>
          {expiryLabel.text}
        </Text>
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  details: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  expiryContainer: {
    alignItems: 'center',
    minWidth: 56,
  },
  expiryText: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
