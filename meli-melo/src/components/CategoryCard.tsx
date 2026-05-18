import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface CategoryCardProps {
  title: string;
  backgroundColor: string;
  iconName: IoniconsName;
  iconColor: string;
  onPress: () => void;
}

export default function CategoryCard({
  title,
  backgroundColor,
  iconName,
  iconColor,
  onPress,
}: CategoryCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor + '33' }]}>
          <Ionicons name={iconName} size={28} color={iconColor} />
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 6,
    marginVertical: 6,
    minHeight: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    lineHeight: 20,
  },
});
