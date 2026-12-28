import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Address, Order } from '../types';

export interface DemoUser {
  name: string;
  email: string;
  phone: string;
}

interface DemoAuthContextValue {
  user: DemoUser | null;
  addresses: Address[];
  orders: Order[];
  lastOrder: Order | null;
  demoLogin: (email: string, name?: string) => void;
  demoLogout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  recordDemoOrder: (order: Order) => void;
}

const AUTH_KEY = 'watchnew_demo_auth_v2';
const ORDERS_KEY = 'watchnew_demo_orders_v2';
const ADDRESSES_KEY = 'watchnew_demo_addresses_v2';

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Aarav Kulkarni',
    phone: '+91 98201 44510',
    street: '14 Marine View Residency, Kala Ghoda',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400001',
    isDefault: true,
  },
];

const DemoAuthContext = createContext<DemoAuthContextValue | undefined>(undefined);

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function DemoAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => readJSON(AUTH_KEY, null));
  const [orders, setOrders] = useState<Order[]>(() => readJSON(ORDERS_KEY, []));
  const [addresses, setAddresses] = useState<Address[]>(() =>
    readJSON(ADDRESSES_KEY, DEFAULT_ADDRESSES)
  );
  const [lastOrder, setLastOrder] = useState<Order | null>(orders[0] || null);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      else localStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
    } catch {
      // ignore
    }
  }, [addresses]);

  const demoLogin = (email: string, name?: string) => {
    setUser({
      name: name?.trim() || email.split('@')[0].replace(/[._-]/g, ' '),
      email: email.trim(),
      phone: '+91 98201 44510',
    });
  };

  const demoLogout = () => setUser(null);

  const addAddress = (addr: Omit<Address, 'id'>) => {
    setAddresses((prev) => [{ ...addr, id: `addr-${Date.now()}` }, ...prev]);
  };

  const recordDemoOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
  };

  return (
    <DemoAuthContext.Provider
      value={{
        user,
        addresses,
        orders,
        lastOrder,
        demoLogin,
        demoLogout,
        addAddress,
        recordDemoOrder,
      }}
    >
      {children}
    </DemoAuthContext.Provider>
  );
}

export function useDemoAuth() {
  const ctx = useContext(DemoAuthContext);
  if (!ctx) throw new Error('useDemoAuth must be used within DemoAuthProvider');
  return ctx;
}
