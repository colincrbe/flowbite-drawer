export type StorageLocation = 'refrigerateur' | 'congelateur' | 'garde_manger';
export type ExpiryStatus = 'ok' | 'soon' | 'urgent' | 'expired';

export interface FoodItem {
  id: string;
  name: string;
  storageLocation: StorageLocation;
  expiryDate: string; // ISO date string
  quantity?: number;
  unit?: string;
  category?: string;
  createdAt: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity?: number;
  unit?: string;
  checked: boolean;
  category?: string;
  createdAt: string;
}

export interface HouseholdProduct {
  id: string;
  name: string;
  brand?: string;
  barcode?: string;
  imageUrl?: string;
  category?: string;
}

export interface LoyaltyCard {
  id: string;
  storeName: string;
  cardNumber: string;
  barcode?: string;
  imageUrl?: string;
  color?: string;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year?: number;
  licensePlate?: string;
  vin?: string;
  color?: string;
  insuranceExpiry?: string;
  controlTechExpiry?: string;
}

export interface Circle {
  id: string;
  name: string;
  description?: string;
  members: CircleMember[];
  createdAt: string;
}

export interface CircleMember {
  id: string;
  name: string;
  avatarUrl?: string;
  role: 'admin' | 'member';
}

export interface Message {
  id: string;
  circleId: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: string;
  readBy: string[];
}
