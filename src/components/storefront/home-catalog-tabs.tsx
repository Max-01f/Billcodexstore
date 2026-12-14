"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ProductCard,
  type ProductCardData,
} from "@/components/storefront/product-card";
import { Button } from "@/components/ui/button";
import { useLanguageStore } from "@/store/language-store";
import { DICTIONARY, translateCategoryName } from "@/lib/i18n";

interface CategoryTab {
  id: string;
  name: string;
  slug: string;
}

export function HomeCatalogTabs({
  categories,
  products,
}: {
  categories: CategoryTab[];
  products: ProductCardData[];
}) {
  const [activeSlug, setActiveSlug] = React.useState<string>("ALL");
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].home;

  const filtered =
    activeSlug === "ALL"
      ? products
      : products.filter((p) => p.categorySlug === activeSlug);

  const tabs = [
    { id: "ALL", name: `${t.allTab} (${products.length})`, slug: "ALL" },
    ...categories.map((c) => ({
      ...c,
      name: translateCategoryName(c.slug, c.name, lang),
    })),
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
            {t.featuredEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.featuredTitle}
          </h2>
        </div>

        <Button variant="outline" size="sm" asChild>
          <Link href="/catalogo" prefetch={true}>
            {t.viewFullCatalog}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      {/* Pestañas interactivas con indicador deslizante fluido */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = activeSlug === tab.slug;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSlug(tab.slug)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#739AF9]/50 hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="home-category-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#739AF9] to-[#4B74E6] shadow-[0_0_16px_rgba(115,154,249,0.3)]"
                />
              )}
              <span className="relative z-10">{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Grilla de productos con transición fluida */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--text-secondary)]">
          {t.noProductsInCat}
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="transform-gpu"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
