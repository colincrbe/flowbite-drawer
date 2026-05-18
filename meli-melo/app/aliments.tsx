import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../src/components/Header';
import TopTabBar from '../src/components/TopTabBar';
import FoodItemCard from '../src/components/FoodItem';
import BottomNav from '../src/components/BottomNav';
import { Colors } from '../src/constants/colors';
import { FoodItem, StorageLocation } from '../src/types';

// ---------------------------------------------------------------------------
// Mock data — in production these would come from alimentsService.getAll()
// ---------------------------------------------------------------------------
const TODAY = new Date();

function daysFromNow(days: number): string {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

const MOCK_ITEMS: FoodItem[] = [
  // Réfrigérateur
  {
    id: '1',
    name: 'Perle de lait citron',
    storageLocation: 'refrigerateur',
    expiryDate: daysFromNow(0),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Sojasun chocolat',
    storageLocation: 'refrigerateur',
    expiryDate: daysFromNow(1),
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Crème fraîche',
    storageLocation: 'refrigerateur',
    expiryDate: daysFromNow(2),
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Skyr recette gourmande',
    storageLocation: 'refrigerateur',
    expiryDate: daysFromNow(2),
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Radis du marché',
    storageLocation: 'refrigerateur',
    expiryDate: daysFromNow(2),
    createdAt: new Date().toISOString(),
  },
  // Congélateur
  {
    id: '6',
    name: 'Brandade de morrue',
    storageLocation: 'congelateur',
    expiryDate: daysFromNow(43),
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    name: '2 chippo',
    storageLocation: 'congelateur',
    expiryDate: daysFromNow(43),
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    name: 'Pâte feuilletée',
    storageLocation: 'congelateur',
    expiryDate: daysFromNow(43),
    createdAt: new Date().toISOString(),
  },
  {
    id: '9',
    name: '4 escalopes de porc',
    storageLocation: 'congelateur',
    expiryDate: daysFromNow(43),
    createdAt: new Date().toISOString(),
  },
  {
    id: '10',
    name: 'Magnum',
    storageLocation: 'congelateur',
    expiryDate: daysFromNow(43),
    createdAt: new Date().toISOString(),
  },
  // Garde-manger
  {
    id: '11',
    name: 'Pâtes rigate',
    storageLocation: 'garde_manger',
    expiryDate: daysFromNow(120),
    createdAt: new Date().toISOString(),
  },
  {
    id: '12',
    name: 'Riz basmati',
    storageLocation: 'garde_manger',
    expiryDate: daysFromNow(200),
    createdAt: new Date().toISOString(),
  },
  {
    id: '13',
    name: 'Haricots rouges en boîte',
    storageLocation: 'garde_manger',
    expiryDate: daysFromNow(365),
    createdAt: new Date().toISOString(),
  },
];

const TABS = [
  { key: 'refrigerateur', label: 'Réfrigérateur' },
  { key: 'congelateur', label: 'Congélateur' },
  { key: 'garde_manger', label: 'Garde-manger' },
];

export default function AlimentsScreen() {
  const [activeTab, setActiveTab] = useState<StorageLocation>('refrigerateur');
  const [items] = useState<FoodItem[]>(MOCK_ITEMS);

  const filteredItems = items.filter((item) => item.storageLocation === activeTab);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <Header
        showBackButton
        onBackPress={() => router.back()}
      />

      {/* Top tab bar */}
      <TopTabBar
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={(key) => setActiveTab(key as StorageLocation)}
      />

      {/* Search button row */}
      <View style={styles.searchRow}>
        <Text style={styles.itemCount}>
          {filteredItems.length} article{filteredItems.length !== 1 ? 's' : ''}
        </Text>
        <TouchableOpacity style={styles.searchButton} activeOpacity={0.8}>
          <Ionicons name="search" size={18} color={Colors.primaryDarkGreen} />
        </TouchableOpacity>
      </View>

      {/* Items list */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredItems.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <Ionicons name="nutrition-outline" size={40} color={Colors.textSecondary} />
            </View>
            <Text style={styles.emptyTitle}>Aucun aliment ici</Text>
            <Text style={styles.emptySubtitle}>
              Appuie sur + pour ajouter un aliment à cet emplacement.
            </Text>
          </View>
        ) : (
          filteredItems.map((item) => (
            <FoodItemCard key={item.id} item={item} />
          ))
        )}

        {/* Bottom padding for the nav bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      <BottomNav
        onHomePress={() => router.push('/')}
        onAddPress={() => {}}
        fabIcon="add"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  itemCount: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  searchButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 4,
    paddingBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.lightGreenBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  bottomPadding: {
    height: 100,
  },
});
