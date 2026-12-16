"use client";

import * as React from "react";
import Link from "next/link";
import { Zap, ShieldCheck, ArrowUpRight, Plus, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToolLogo } from "@/components/ui/tool-logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { useLanguageStore } from "@/store/language-store";
import { formatPrice } from "@/lib/currency";
import { DICTIONARY, formatWarrantyI18n, translateCategoryName } from "@/lib/i18n";
import { translateProduct, translateVariantName } from "@/lib/product-i18n";
import { buildWhatsAppProductUrl } from "@/lib/whatsapp";
import { toast } from "sonner";

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  imageUrl: string | null;
  platformBadge: string | null;
  deliveryType: "AUTO" | "MANUAL";
  warrantyDays: number;
  isOutOfStock?: boolean;
  categoryName: string;
  categorySlug: string;
  defaultVariant: {
    id: string;
    name: string;
    priceUsd: number;
    compareAtPriceUsd: number | null;
    durationDays: number;
    stockCount: number;
  } | null;
}

export function ProductCard({ product }: { product: ProductCardData }) {
  const addItem = useCartStore((s) => s.addItem);
  const currency = useCurrencyStore((s) => s.currency);
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].card;
  const [justAdded, setJustAdded] = React.useState(false);

  const variant = product.defaultVariant;
  const translated = translateProduct(
    product.slug,
    {
      name: product.name,
      platformBadge: product.platformBadge ?? undefined,
      shortDescription: product.shortDescription,
      description: product.shortDescription,
      activationSteps: [],
      warrantyTerms: "",
    },
    lang
  );
  const displayVariantName = variant
    ? translateVariantName(variant.name, lang)
    : t.noVariants;

  const outOfStock = Boolean(product.isOutOfStock);
  const inStock = Boolean(variant) && !outOfStock;

  const priceFormatted = variant
    ? `${formatPrice(variant.priceUsd, currency)} (${currency})`
    : lang === "en"
      ? "Inquire"
      : "Consultar";

  const whatsappUrl = buildWhatsAppProductUrl({
    productName: translated.name,
    variantName: variant ? displayVariantName : "Standard",
    priceText: priceFormatted,
    lang,
    productUrl: `/producto/${product.slug}`,
  });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!variant || !inStock) return;

    addItem({
      productId: product.id,
      variantId: variant.id,
      productName: product.name,
      variantName: variant.name,
      slug: product.slug,
      imageUrl: product.imageUrl,
      priceUsd: variant.priceUsd,
      durationDays: variant.durationDays,
      deliveryType: product.deliveryType,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
    toast.success(`${translated.name} agregado al carrito`);
  };

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-200 ${
        outOfStock
          ? "grayscale opacity-65 border-zinc-700/70 bg-zinc-900/75"
          : "border-[var(--border-subtle)] bg-[var(--surface)] hover:-translate-y-1 hover:border-[#739AF9]/60 hover:shadow-[0_12px_32px_rgba(115,154,249,0.12)]"
      }`}
    >
      {outOfStock && (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 10px)",
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-zinc-300/70 to-transparent animate-pulse" />
        </>
      )}
      <div className="relative z-10">
        {/* Fila superior: Logo grande a la izquierda + Badges limpios a la derecha */}
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/producto/${product.slug}`}
            className="relative shrink-0 focus:outline-none"
          >
            <ToolLogo
              src={product.imageUrl}
              alt={product.name}
              size="lg"
              className={
                outOfStock
                  ? "opacity-60 border-zinc-600/60"
                  : "group-hover:border-[#739AF9]/60 transition-colors"
              }
            />
            {outOfStock && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[20px] bg-black/45">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-zinc-900/90 text-white shadow-md animate-pulse">
                  <X className="h-4 w-4 stroke-[2.5]" />
                </span>
              </span>
            )}
          </Link>

          <div className="flex flex-col items-end gap-1.5 min-w-0">
            {outOfStock ? (
              <Badge variant="danger" className="gap-1 animate-pulse">
                <X className="h-3 w-3 stroke-[2.5]" />
                {t.outOfStock}
              </Badge>
            ) : (
              <Badge variant="success">{DICTIONARY[lang].product.available}</Badge>
            )}
            {translated.platformBadge && (
              <span className="font-mono text-[11px] text-[#9DB9FC] truncate max-w-full">
                {translated.platformBadge}
              </span>
            )}
          </div>
        </div>

        {/* Nombre de la herramienta a todo lo ancho (sin cortes) */}
        <Link
          href={`/producto/${product.slug}`}
          className="mt-4 block group/title focus:outline-none"
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover/title:text-[#739AF9] transition-colors line-clamp-2 leading-snug">
              {translated.name}
            </h3>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-[#739AF9]" />
          </div>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] truncate">
            {translateCategoryName(product.categorySlug, product.categoryName, lang)}
          </p>
          <p className="mt-1 line-clamp-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
            {translated.shortDescription}
          </p>
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <Badge variant="brand">
            <Zap className="h-3 w-3" />
            {product.deliveryType === "AUTO" ? t.instant : t.assisted}
          </Badge>
          <Badge variant="default">
            <ShieldCheck className="h-3 w-3" />
            {formatWarrantyI18n(product.warrantyDays, lang)}
          </Badge>
        </div>
      </div>

      {/* Footer de precio y botones sin solapamientos */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
            {displayVariantName}
          </p>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
            <span className="font-mono text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
              {variant ? formatPrice(variant.priceUsd, currency) : "—"}
            </span>
            {variant?.compareAtPriceUsd && (
              <span className="font-mono text-xs text-[var(--text-muted)] line-through whitespace-nowrap">
                {formatPrice(variant.compareAtPriceUsd, currency)}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={!inStock}
            onClick={handleQuickAdd}
            title={t.addToCart}
            aria-label={`${t.addToCart} ${translated.name}`}
          >
            {justAdded ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </Button>
          {inStock ? (
            <Button size="sm" asChild>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.acquire} ${product.name}`}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                {t.acquire}
              </a>
            </Button>
          ) : (
            <Button size="sm" disabled className="gap-1.5">
              <X className="h-3.5 w-3.5" />
              {t.outOfStock}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
