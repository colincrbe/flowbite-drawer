import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface HeaderProps {
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export default function Header({ showBackButton = false, onBackPress }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {showBackButton && (
          <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color={Colors.primaryDarkGreen} />
          </TouchableOpacity>
        )}
        <Text style={styles.logoText}>
          <Text style={styles.logoMeli}>meli </Text>
          <Text style={styles.logoMelo}>melo</Text>
        </Text>
      </View>
      <View style={styles.iconsContainer}>
        <TouchableOpacity style={styles.iconButton}>
          <MaterialCommunityIcons
            name="shimmer"
            size={24}
            color={Colors.primaryDarkGreen}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.avatarButton}>
          <Ionicons name="person-circle" size={28} color={Colors.primaryDarkGreen} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.background,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 10,
    padding: 4,
  },
  logoText: {
    fontSize: 24,
  },
  logoMeli: {
    fontStyle: 'italic',
    fontWeight: '700',
    color: Colors.primaryDarkGreen,
    fontSize: 24,
  },
  logoMelo: {
    fontStyle: 'italic',
    fontWeight: '400',
    color: Colors.primaryDarkGreen,
    fontSize: 24,
  },
  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  avatarButton: {
    padding: 4,
  },
});
