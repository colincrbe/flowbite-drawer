import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface BottomNavProps {
  onHomePress?: () => void;
  onAddPress?: () => void;
  fabIcon?: 'add' | 'ellipsis-vertical';
}

export default function BottomNav({
  onHomePress,
  onAddPress,
  fabIcon = 'add',
}: BottomNavProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {/* Home pill button */}
        <TouchableOpacity style={styles.homeButton} onPress={onHomePress} activeOpacity={0.85}>
          <Ionicons name="home" size={22} color={Colors.primaryDarkGreen} />
        </TouchableOpacity>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* FAB */}
        <TouchableOpacity style={styles.fabButton} onPress={onAddPress} activeOpacity={0.85}>
          <Ionicons name={fabIcon} size={26} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 28,
    paddingTop: 8,
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    pointerEvents: 'box-none',
  },
  homeButton: {
    backgroundColor: Colors.white,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  spacer: {
    flex: 1,
  },
  fabButton: {
    backgroundColor: Colors.primaryDarkGreen,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
