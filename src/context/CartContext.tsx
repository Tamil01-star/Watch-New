import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Product } from '../types';

export type DeliveryMethod = 'standard' | 'express';

const COUPON_CODES: Record<string, { percent: number; label: string }> = {
  WATCHNEW10: { percent: 10, label: '10% Welcome Privilege' },
  LUXURY15: { percent: 15, label: '15% Atelier Edition Offer' },
};

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  itemCount: number;
  subtotal: number;
  couponCode: string | null;
  couponLabel: string | null;
  discountAmount: number;
  deliveryMethod: DeliveryMethod;
  shippingFee: number;
  total: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, quantity?: number, selectedStrap?: string, open?: boolean) => void;
  removeFromCart: (productId: string, selectedStrap: string) => void;
  updateQuantity: (productId: string, selectedStrap: string, quantity: number) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  clearCart: () => void;
}

const CART_KEY = 'watchnew_cart_v2';
const FREE_SHIPPING_THRESHOLD = 9999;

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addToCart = (
    product: Product,
    quantity = 1,
    selectedStrap?: string,
    open = true
  ) => {
    const strap = selectedStrap || product.strapOptions[0] || product.strapMaterial;
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.selectedStrap === strap
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(next[idx].quantity + quantity, product.stock || 20),
        };
        return next;
      }
      return [...prev, { product, quantity, selectedStrap: strap }];
    });
    if (open) setIsDrawerOpen(true);
  };

  const removeFromCart = (productId: string, selectedStrap: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.selectedStrap === selectedStrap))
    );
  };

  const updateQuantity = (productId: string, selectedStrap: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedStrap);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.selectedStrap === selectedStrap
          ? { ...i, quantity: Math.min(quantity, i.product.stock || 20) }
          : i
      )
    );
  };

  const applyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { ok: false, message: 'Please enter a coupon code.' };
    const found = COUPON_CODES[code];
    if (!found) {
      return {
        ok: false,
        message: 'Invalid demo coupon. Try WATCHNEW10 or LUXURY15.',
      };
    }
    setCouponCode(code);
    return { ok: true, message: `${found.label} applied.` };
  };

  const removeCoupon = () => setCouponCode(null);

  const clearCart = () => {
    setItems([]);
    setCouponCode(null);
  };

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const couponInfo = couponCode ? COUPON_CODES[couponCode] : null;
  const discountAmount = couponInfo
    ? Math.round((subtotal * couponInfo.percent) / 100)
    : 0;

  const shippingFee = useMemo(() => {
    if (items.length === 0) return 0;
    if (deliveryMethod === 'express') return 599;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 299;
  }, [items.length, subtotal, deliveryMethod]);

  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        itemCount,
        subtotal,
        couponCode,
        couponLabel: couponInfo?.label || null,
        discountAmount,
        deliveryMethod,
        shippingFee,
        total,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        applyCoupon,
        removeCoupon,
        setDeliveryMethod,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
