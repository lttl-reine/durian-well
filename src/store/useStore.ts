import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export type OrderStatus = 'Chờ xử lý' | 'Đang giao' | 'Đã giao' | 'Đã hủy';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  wholeKg: number;
  fleshKg: number;
  shippingFee: number;
  trackingCode: string;
  notes: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

interface Settings {
  wholePrice: number;
  fleshPrice: number;
}

interface StoreState {
  orders: Order[];
  settings: Settings;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  updateOrderTracking: (id: string, trackingCode: string) => void;
  deleteOrder: (id: string) => void;
  clearOrders: () => void;
  updateSettings: (settings: Partial<Settings>) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      orders: [],
      settings: {
        wholePrice: 100000,
        fleshPrice: 300000,
      },
      addOrder: (orderData) =>
        set((state) => ({
          orders: [
            {
              ...orderData,
              id: uuidv4(),
              createdAt: new Date().toISOString(),
              status: 'Chờ xử lý',
            },
            ...state.orders,
          ],
        })),
      updateOrderStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        })),
      updateOrderTracking: (id, trackingCode) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, trackingCode } : order
          ),
        })),
      deleteOrder: (id) =>
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        })),
      clearOrders: () => set({ orders: [] }),
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
    }),
    {
      name: 'durian-orders-storage',
    }
  )
);
