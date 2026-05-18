import React from 'react';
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
import CategoryCard from '../src/components/CategoryCard';
import BottomNav from '../src/components/BottomNav';
import { Colors } from '../src/constants/colors';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface Category {
  key: string;
  title: string;
  backgroundColor: string;
  iconName: IoniconsName;
  iconColor: string;
  route: string;
}

const CATEGORIES: Category[] = [
  {
    key: 'aliments',
    title: 'Aliments',
    backgroundColor: Colors.categoryFood,
    iconName: 'nutrition',
    iconColor: '#16A34A',
    route: '/aliments',
  },
  {
    key: 'courses',
    title: 'Courses',
    backgroundColor: Colors.categoryShopping,
    iconName: 'cart',
    iconColor: '#EA580C',
    route: '/courses',
  },
  {
    key: 'calendrier',
    title: 'Calendrier',
    backgroundColor: Colors.categoryCalendar,
    iconName: 'calendar',
    iconColor: '#2563EB',
    route: '/calendrier',
  },
  {
    key: 'taches',
    title: 'Tâches',
    backgroundColor: Colors.categoryTasks,
    iconName: 'checkmark-circle',
    iconColor: '#CA8A04',
    route: '/taches',
  },
  {
    key: 'fidelite',
    title: 'Fidélité',
    backgroundColor: Colors.categoryLoyalty,
    iconName: 'card',
    iconColor: '#0284C7',
    route: '/fidelite',
  },
  {
    key: 'vehicules',
    title: 'Véhicules',
    backgroundColor: Colors.categoryVehicles,
    iconName: 'car',
    iconColor: '#D97706',
    route: '/vehicules',
  },
  {
    key: 'cercles',
    title: 'Cercles',
    backgroundColor: Colors.categoryCircles,
    iconName: 'people',
    iconColor: '#B45309',
    route: '/cercles',
  },
  {
    key: 'messages',
    title: 'Messages',
    backgroundColor: Colors.categoryMessages,
    iconName: 'chatbubbles',
    iconColor: '#0369A1',
    route: '/messages',
  },
];

export default function HomeScreen() {
  const rows: Category[][] = [];
  for (let i = 0; i < CATEGORIES.length; i += 2) {
    rows.push(CATEGORIES.slice(i, i + 2));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <Header />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Mes catégories</Text>

        <View style={styles.gridWrapper}>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((cat) => (
                <CategoryCard
                  key={cat.key}
                  title={cat.title}
                  backgroundColor={cat.backgroundColor}
                  iconName={cat.iconName}
                  iconColor={cat.iconColor}
                  onPress={() => router.push(cat.route as never)}
                />
              ))}
              {/* Fill empty slot if row has only 1 item */}
              {row.length === 1 && <View style={styles.emptySlot} />}
            </View>
          ))}
        </View>

        {/* Feedback card */}
        <TouchableOpacity style={styles.feedbackCard} activeOpacity={0.85}>
          <View style={styles.feedbackIconContainer}>
            <Ionicons name="bulb" size={24} color="#F59E0B" />
          </View>
          <View style={styles.feedbackContent}>
            <Text style={styles.feedbackTitle}>Fais part de tes idées!</Text>
            <Text style={styles.feedbackSubtitle}>
              Tu as une suggestion ou une amélioration? Dis-nous tout.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>

        {/* Bottom padding for nav bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      <BottomNav
        onHomePress={() => {}}
        onAddPress={() => {}}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    paddingHorizontal: 22,
    marginBottom: 8,
  },
  gridWrapper: {
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
  },
  emptySlot: {
    flex: 1,
    marginHorizontal: 6,
    marginVertical: 6,
  },
  feedbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  feedbackIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.lightOrangeBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  feedbackContent: {
    flex: 1,
    marginRight: 8,
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  feedbackSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  bottomPadding: {
    height: 90,
  },
});
