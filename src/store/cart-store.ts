"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  slug: string;
  imageUrl?: string | null;
  priceUsd: number;
  durationDays: number;
  deliveryType: "AUTO" | "MANUAL";
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  couponCode: string | null;
  discountUsd: number;
  setOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  applyCoupon: (code: string | null, discountUsd: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      couponCode: null,
      discountUsd: 0,
      setOpen: (open) => set({ isOpen: open }),
      addItem: (newItem) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.variantId === newItem.variantId
          );
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((i) =>
                i.variantId === newItem.variantId
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            };
          }
          return {
            isOpen: true,
            items: [...state.items, { ...newItem, quantity: 1 }],
          };
        }),
      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        })),
      updateQuantity: (variantId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.variantId !== variantId)
              : state.items.map((i) =>
                  i.variantId === variantId ? { ...i, quantity } : i
                ),
        })),
      applyCoupon: (couponCode, discountUsd) =>
        set({ couponCode, discountUsd }),
      clearCart: () => set({ items: [], couponCode: null, discountUsd: 0 }),
    }),
    {
      name: "billcodex-cart",
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
        discountUsd: state.discountUsd,
      }),
    }
  )
);
