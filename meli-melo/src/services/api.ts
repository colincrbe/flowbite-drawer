import {
  FoodItem,
  ShoppingItem,
  HouseholdProduct,
  LoyaltyCard,
  Vehicle,
  Circle,
  Message,
} from '../types';

// ---------------------------------------------------------------------------
// Configuration — change BASE_URL to point to your backend
// ---------------------------------------------------------------------------
const BASE_URL = 'https://api.melimelo.app/v1';

// ---------------------------------------------------------------------------
// Auth token — set this after login
// ---------------------------------------------------------------------------
let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------
function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  return headers;
}

async function request<T>(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  path: string,
  body?: unknown,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: buildHeaders(),
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error ${response.status}: ${errorText}`);
  }

  // DELETE typically returns 204 No Content
  if (response.status === 204) {
    return undefined as unknown as T;
  }

  return response.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Aliments service
// ---------------------------------------------------------------------------
export const alimentsService = {
  getAll(): Promise<FoodItem[]> {
    return request<FoodItem[]>('GET', '/food-items');
  },

  getByLocation(location: FoodItem['storageLocation']): Promise<FoodItem[]> {
    return request<FoodItem[]>('GET', `/food-items?location=${location}`);
  },

  create(item: Omit<FoodItem, 'id' | 'createdAt'>): Promise<FoodItem> {
    return request<FoodItem>('POST', '/food-items', item);
  },

  update(id: string, item: Partial<FoodItem>): Promise<FoodItem> {
    return request<FoodItem>('PATCH', `/food-items/${id}`, item);
  },

  delete(id: string): Promise<void> {
    return request<void>('DELETE', `/food-items/${id}`);
  },
};

// ---------------------------------------------------------------------------
// Courses service (shopping lists)
// ---------------------------------------------------------------------------
export const coursesService = {
  getAll(): Promise<ShoppingItem[]> {
    return request<ShoppingItem[]>('GET', '/shopping-items');
  },

  create(item: Omit<ShoppingItem, 'id' | 'createdAt'>): Promise<ShoppingItem> {
    return request<ShoppingItem>('POST', '/shopping-items', item);
  },

  update(id: string, item: Partial<ShoppingItem>): Promise<ShoppingItem> {
    return request<ShoppingItem>('PATCH', `/shopping-items/${id}`, item);
  },

  delete(id: string): Promise<void> {
    return request<void>('DELETE', `/shopping-items/${id}`);
  },

  toggleChecked(id: string, checked: boolean): Promise<ShoppingItem> {
    return request<ShoppingItem>('PATCH', `/shopping-items/${id}`, { checked });
  },
};

// ---------------------------------------------------------------------------
// Household products service
// ---------------------------------------------------------------------------
export const householdService = {
  getAll(): Promise<HouseholdProduct[]> {
    return request<HouseholdProduct[]>('GET', '/household-products');
  },

  create(product: Omit<HouseholdProduct, 'id'>): Promise<HouseholdProduct> {
    return request<HouseholdProduct>('POST', '/household-products', product);
  },

  update(id: string, product: Partial<HouseholdProduct>): Promise<HouseholdProduct> {
    return request<HouseholdProduct>('PATCH', `/household-products/${id}`, product);
  },

  delete(id: string): Promise<void> {
    return request<void>('DELETE', `/household-products/${id}`);
  },
};

// ---------------------------------------------------------------------------
// Loyalty cards service
// ---------------------------------------------------------------------------
export const loyaltyService = {
  getAll(): Promise<LoyaltyCard[]> {
    return request<LoyaltyCard[]>('GET', '/loyalty-cards');
  },

  create(card: Omit<LoyaltyCard, 'id'>): Promise<LoyaltyCard> {
    return request<LoyaltyCard>('POST', '/loyalty-cards', card);
  },

  update(id: string, card: Partial<LoyaltyCard>): Promise<LoyaltyCard> {
    return request<LoyaltyCard>('PATCH', `/loyalty-cards/${id}`, card);
  },

  delete(id: string): Promise<void> {
    return request<void>('DELETE', `/loyalty-cards/${id}`);
  },
};

// ---------------------------------------------------------------------------
// Vehicles service
// ---------------------------------------------------------------------------
export const vehiclesService = {
  getAll(): Promise<Vehicle[]> {
    return request<Vehicle[]>('GET', '/vehicles');
  },

  create(vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> {
    return request<Vehicle>('POST', '/vehicles', vehicle);
  },

  update(id: string, vehicle: Partial<Vehicle>): Promise<Vehicle> {
    return request<Vehicle>('PATCH', `/vehicles/${id}`, vehicle);
  },

  delete(id: string): Promise<void> {
    return request<void>('DELETE', `/vehicles/${id}`);
  },
};

// ---------------------------------------------------------------------------
// Circles service
// ---------------------------------------------------------------------------
export const circlesService = {
  getAll(): Promise<Circle[]> {
    return request<Circle[]>('GET', '/circles');
  },

  create(circle: Omit<Circle, 'id' | 'createdAt'>): Promise<Circle> {
    return request<Circle>('POST', '/circles', circle);
  },

  update(id: string, circle: Partial<Circle>): Promise<Circle> {
    return request<Circle>('PATCH', `/circles/${id}`, circle);
  },

  delete(id: string): Promise<void> {
    return request<void>('DELETE', `/circles/${id}`);
  },
};

// ---------------------------------------------------------------------------
// Messages service
// ---------------------------------------------------------------------------
export const messagesService = {
  getByCircle(circleId: string): Promise<Message[]> {
    return request<Message[]>('GET', `/circles/${circleId}/messages`);
  },

  create(circleId: string, message: Omit<Message, 'id' | 'createdAt' | 'readBy'>): Promise<Message> {
    return request<Message>('POST', `/circles/${circleId}/messages`, message);
  },

  delete(circleId: string, messageId: string): Promise<void> {
    return request<void>('DELETE', `/circles/${circleId}/messages/${messageId}`);
  },

  markRead(circleId: string, messageId: string, userId: string): Promise<Message> {
    return request<Message>('PATCH', `/circles/${circleId}/messages/${messageId}/read`, { userId });
  },
};
