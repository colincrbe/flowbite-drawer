import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Header from '../src/components/Header';
import TopTabBar from '../src/components/TopTabBar';
import BottomNav from '../src/components/BottomNav';
import { Colors } from '../src/constants/colors';
import { ShoppingItem, HouseholdProduct } from '../src/types';

// ---------------------------------------------------------------------------
// Mock data — in production these would come from coursesService / householdService
// ---------------------------------------------------------------------------
const MOCK_SHOPPING_ITEMS: ShoppingItem[] = [];
const MOCK_HOUSEHOLD_PRODUCTS: HouseholdProduct[] = [];

const TABS = [
  { key: 'liste', label: 'Liste de course' },
  { key: 'produits', label: 'Produits du foyer' },
  { key: 'info', label: 'ⓘ' },
];

// ---------------------------------------------------------------------------
// Sub-screens
// ---------------------------------------------------------------------------

function ListeTab() {
  // In production: useState initialized from coursesService.getAll()
  const [items, setItems] = useState<ShoppingItem[]>(MOCK_SHOPPING_ITEMS);
  const [inputText, setInputText] = useState('');

  function handleAdd() {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: trimmed,
      checked: false,
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [...prev, newItem]);
    setInputText('');
  }

  function toggleItem(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const unchecked = items.filter((i) => !i.checked);
  const checked = items.filter((i) => i.checked);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Add item input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          placeholder="Ajouter un article..."
          placeholderTextColor={Colors.textSecondary}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={styles.addInputButton}
          onPress={handleAdd}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={22} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {items.length === 0 ? (
          /* Empty state */
          <View style={styles.emptyState}>
            <View style={styles.emptyIconGradient}>
              <Ionicons name="bag-handle-outline" size={42} color={Colors.white} />
            </View>
            <Text style={styles.emptyTitle}>Aucun article dans ta liste</Text>
            <Text style={styles.emptySubtitle}>
              Saisis le nom d'un article ci-dessus et appuie sur + pour l'ajouter.
            </Text>
          </View>
        ) : (
          <>
            {/* Unchecked items */}
            {unchecked.map((item) => (
              <ShoppingItemRow
                key={item.id}
                item={item}
                onToggle={() => toggleItem(item.id)}
                onRemove={() => removeItem(item.id)}
              />
            ))}

            {/* Checked items section */}
            {checked.length > 0 && (
              <>
                <Text style={styles.checkedSectionLabel}>
                  Dans le panier ({checked.length})
                </Text>
                {checked.map((item) => (
                  <ShoppingItemRow
                    key={item.id}
                    item={item}
                    onToggle={() => toggleItem(item.id)}
                    onRemove={() => removeItem(item.id)}
                  />
                ))}
              </>
            )}
          </>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onToggle: () => void;
  onRemove: () => void;
}

function ShoppingItemRow({ item, onToggle, onRemove }: ShoppingItemRowProps) {
  return (
    <View style={styles.shoppingCard}>
      <TouchableOpacity
        onPress={onToggle}
        style={styles.checkboxContainer}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
          {item.checked && (
            <Ionicons name="checkmark" size={14} color={Colors.white} />
          )}
        </View>
      </TouchableOpacity>

      <Text
        style={[styles.shoppingItemName, item.checked && styles.shoppingItemNameChecked]}
        numberOfLines={1}
      >
        {item.name}
      </Text>

      {item.quantity !== undefined && (
        <Text style={styles.shoppingQuantity}>
          {item.quantity}
          {item.unit ? ` ${item.unit}` : ''}
        </Text>
      )}

      <TouchableOpacity onPress={onRemove} style={styles.removeButton} activeOpacity={0.7}>
        <Ionicons name="close" size={16} color={Colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

function ProduitsTab() {
  // In production: useState initialized from householdService.getAll()
  const [products] = useState<HouseholdProduct[]>(MOCK_HOUSEHOLD_PRODUCTS);

  if (products.length === 0) {
    return (
      <ScrollView
        contentContainerStyle={styles.produitsEmpty}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero illustration placeholder */}
        <View style={styles.heroIllustration}>
          <Ionicons name="storefront-outline" size={64} color={Colors.primaryDarkGreen} />
        </View>

        <Text style={styles.produitsTitle}>
          Tes produits du quotidien, à portée de main
        </Text>
        <Text style={styles.produitsSubtitle}>
          Enregistre tes produits ménagers pour les retrouver facilement, suivre tes stocks et organiser tes achats.
        </Text>

        <TouchableOpacity style={styles.addProductButton} activeOpacity={0.85}>
          <Ionicons name="add" size={18} color={Colors.white} style={styles.addProductIcon} />
          <Text style={styles.addProductButtonText}>Ajouter un produit</Text>
        </TouchableOpacity>

        <Text style={styles.productHint}>
          Tu peux scanner le code-barres ou entrer le nom manuellement.
        </Text>

        <View style={styles.bottomPadding} />
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    >
      {products.map((product) => (
        <View key={product.id} style={styles.productCard}>
          <View style={styles.productIconContainer}>
            <Ionicons name="cube-outline" size={24} color={Colors.primaryDarkGreen} />
          </View>
          <View style={styles.productDetails}>
            <Text style={styles.productName}>{product.name}</Text>
            {product.brand !== undefined && (
              <Text style={styles.productBrand}>{product.brand}</Text>
            )}
          </View>
        </View>
      ))}
      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

function InfoTab() {
  return (
    <ScrollView
      contentContainerStyle={styles.infoContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.infoCard}>
        <View style={styles.infoIconContainer}>
          <Ionicons name="information-circle" size={28} color={Colors.primaryDarkGreen} />
        </View>
        <Text style={styles.infoTitle}>Liste de course</Text>
        <Text style={styles.infoBody}>
          Crée et gère ta liste de courses facilement. Coche les articles au fur et à mesure de tes achats. Les articles cochés apparaissent dans la section "Dans le panier".
        </Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoIconContainer}>
          <Ionicons name="home" size={28} color={Colors.primaryDarkGreen} />
        </View>
        <Text style={styles.infoTitle}>Produits du foyer</Text>
        <Text style={styles.infoBody}>
          Enregistre tes produits ménagers récurrents (lessive, liquide vaisselle, etc.) pour les retrouver rapidement et ne jamais manquer de rien.
        </Text>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Main Screen
// ---------------------------------------------------------------------------

export default function CoursesScreen() {
  const [activeTab, setActiveTab] = useState('liste');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <Header
        showBackButton
        onBackPress={() => router.back()}
      />

      <TopTabBar
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <View style={styles.flex}>
        {activeTab === 'liste' && <ListeTab />}
        {activeTab === 'produits' && <ProduitsTab />}
        {activeTab === 'info' && <InfoTab />}
      </View>

      <BottomNav
        onHomePress={() => router.push('/')}
        onAddPress={() => {}}
        fabIcon={activeTab === 'liste' ? 'ellipsis-vertical' : 'add'}
      />
    </SafeAreaView>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },

  // ---- Add input row ----
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
    gap: 10,
  },
  textInput: {
    flex: 1,
    height: 46,
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: Colors.textPrimary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  addInputButton: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: Colors.primaryDarkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ---- List content ----
  listContent: {
    paddingTop: 4,
    paddingBottom: 16,
  },

  // ---- Shopping item card ----
  shoppingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.primaryDarkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.primaryDarkGreen,
    borderColor: Colors.primaryDarkGreen,
  },
  shoppingItemName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  shoppingItemNameChecked: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  shoppingQuantity: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginHorizontal: 8,
  },
  removeButton: {
    padding: 4,
  },
  checkedSectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // ---- Empty state (Liste) ----
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingHorizontal: 40,
  },
  emptyIconGradient: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.warningOrange,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: Colors.warningOrange,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },

  // ---- Produits empty state ----
  produitsEmpty: {
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 32,
  },
  heroIllustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.lightGreenBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  produitsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 28,
  },
  produitsSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  addProductButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryDarkGreen,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginBottom: 16,
    shadowColor: Colors.primaryDarkGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  addProductIcon: {
    marginRight: 8,
  },
  addProductButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
  },
  productHint: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  // ---- Produit cards ----
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  productIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: Colors.lightGreenBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  productBrand: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },

  // ---- Info tab ----
  infoContent: {
    padding: 16,
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.lightGreenBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  infoBody: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  // ---- Shared ----
  bottomPadding: {
    height: 100,
  },
});
