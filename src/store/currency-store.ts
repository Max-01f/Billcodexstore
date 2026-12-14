"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SupportedCurrency } from "@/lib/currency";

interface CurrencyState {
  currency: SupportedCurrency;
  hasManualSelection: boolean;
  setCurrency: (currency: SupportedCurrency, manual?: boolean) => void;
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: "PEN",
      hasManualSelection: false,
      setCurrency: (currency, manual = true) =>
        set((state) => ({
          currency,
          hasManualSelection: manual ? true : state.hasManualSelection,
        })),
    }),
    {
      name: "billcodex-currency",
    }
  )
);
