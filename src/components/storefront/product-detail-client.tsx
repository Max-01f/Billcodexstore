"use client";

import * as React from "react";
import {
  Zap,
  ShieldCheck,
  Check,
  ShoppingBag,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { useLanguageStore } from "@/store/language-store";
import { formatPrice } from "@/lib/currency";
import { DICTIONARY, formatWarrantyI18n } from "@/lib/i18n";
import { translateVariantName } from "@/lib/product-i18n";
import { buildWhatsAppProductUrl } from "@/lib/whatsapp";
import { toast } from "sonner";

export interface VariantOption {
  id: string;
  name: string;
  accountType: "PRIVATE" | "SHARED" | "LICENSE_KEY";
  durationDays: number;
  priceUsd: number;
  compareAtPriceUsd: number | null;
  stockCount: number;
}

interface ProductDetailClientProps {
  productId: string;
  productName: string;
  slug: string;
  imageUrl?: string | null;
  deliveryType: "AUTO" | "MANUAL";
  warrantyDays: number;
  variants: VariantOption[];
}

export function ProductDetailClient({
  productId,
  productName,
  slug,
  imageUrl,
  deliveryType,
  warrantyDays,
  variants,
}: ProductDetailClientProps) {
  const addItem = useCartStore((s) => s.addItem);
  const currency = useCurrencyStore((s) => s.currency);
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].product;
  const tc = DICTIONARY[lang].card;

  const [selectedId, setSelectedId] = React.useState(variants[0]?.id || "");
  const selected = variants.find((v) => v.id === selectedId) ?? variants[0];

  if (!selected) return null;

  const inStock = selected.stockCount > 0 || deliveryType === "MANUAL";
  const priceText = `${formatPrice(selected.priceUsd, currency)} (${currency})`;
  const whatsappUrl = buildWhatsAppProductUrl({
    productName,
    variantName: translateVariantName(selected.name, lang),
    priceText,
    lang,
    productUrl: `/producto/${slug}`,
  });

  const handleAddToCart = () => {
    if (!inStock) return;
    addItem({
      productId,
      variantId: selected.id,
      productName,
      variantName: selected.name,
      slug,
      imageUrl,
      priceUsd: selected.priceUsd,
      durationDays: selected.durationDays,
      deliveryType,
    });
    toast.success(`${productName} (${selected.name}) agregado al carrito`);
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            {t.selectedPrice}
          </p>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="font-mono text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {formatPrice(selected.priceUsd, currency)}
            </span>
            {selected.compareAtPriceUsd && (
              <span className="font-mono text-sm text-[var(--text-muted)] line-through">
                {formatPrice(selected.compareAtPriceUsd, currency)}
              </span>
            )}
          </div>
        </div>

        {inStock ? (
          <Badge variant="success">
            {deliveryType === "AUTO"
              ? `${tc.inStock} (${selected.stockCount})`
              : t.available}
          </Badge>
        ) : (
          <Badge variant="danger">{tc.outOfStock}</Badge>
        )}
      </div>

      {/* Selector de Variantes */}
      <div>
        <label className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
          {t.choosePlan}
        </label>
        <div className="mt-3 grid grid-cols-1 gap-2.5">
          {variants.map((v) => {
            const isSelected = v.id === selected.id;
            const available = v.stockCount > 0 || deliveryType === "MANUAL";
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedId(v.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#739AF9] bg-[var(--bg-secondary)] shadow-[0_0_16px_rgba(115,154,249,0.14)]"
                    : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-[#739AF9] bg-[#739AF9] text-white"
                        : "border-[var(--border-strong)]"
                    }`}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[var(--text-primary)] leading-snug">
                      {translateVariantName(v.name, lang)}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {v.durationDays} {t.days} ·{" "}
                      {available ? t.available : t.outOfStockShort}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {formatPrice(v.priceUsd, currency)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CTAs: Protagonista WhatsApp + Secundario Carrito */}
      <div className="space-y-2.5">
        {inStock ? (
          <Button size="lg" className="w-full" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" />
              {t.acquireWhatsApp}
            </a>
          </Button>
        ) : (
          <Button size="lg" className="w-full" disabled>
            {tc.outOfStock}
          </Button>
        )}

        <Button
          variant="outline"
          size="lg"
          className="w-full"
          disabled={!inStock}
          onClick={handleAddToCart}
        >
          <ShoppingBag className="h-4 w-4" />
          {t.addToCart}
        </Button>
      </div>

      {/* Garantías reales */}
      <div className="grid grid-cols-1 gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)] sm:grid-cols-3">
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-[#739AF9]" />
          {deliveryType === "AUTO" ? tc.instant : tc.assisted}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#739AF9]" />
          {formatWarrantyI18n(warrantyDays, lang)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#739AF9]" />
          {t.supportWhatsApp}
        </span>
      </div>
    </div>
  );
}
