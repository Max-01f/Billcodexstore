"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SupportedLanguage = "es" | "en";

interface LanguageState {
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: "es",
      setLang: (lang) => set({ lang }),
    }),
    {
      name: "billcodex-lang",
    }
  )
);
