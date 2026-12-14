"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ToolLogo } from "@/components/ui/tool-logo";
import {
  ProductDetailClient,
  type VariantOption,
} from "@/components/storefront/product-detail-client";
import {
  ProductCard,
  type ProductCardData,
} from "@/components/storefront/product-card";
import { useLanguageStore } from "@/store/language-store";
import {
  DICTIONARY,
  formatWarrantyI18n,
  translateCategoryName,
} from "@/lib/i18n";
import { translateProduct } from "@/lib/product-i18n";

interface ProductDetailViewProps {
  product: {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    imageUrl: string | null;
    platformBadge: string | null;
    deliveryType: "AUTO" | "MANUAL";
    warrantyDays: number;
    warrantyTerms: string | null;
    activationSteps: string[];
    categoryName: string;
    categorySlug: string;
  };
  variants: VariantOption[];
  relatedCards: ProductCardData[];
}

export function ProductDetailView({
  product,
  variants,
  relatedCards,
}: ProductDetailViewProps) {
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].product;

  const translated = translateProduct(
    product.slug,
    {
      name: product.name,
      platformBadge: product.platformBadge ?? undefined,
      shortDescription: product.shortDescription,
      description: product.description,
      activationSteps: product.activationSteps,
      warrantyTerms: product.warrantyTerms || "",
    },
    lang
  );

  const catName = translateCategoryName(
    product.categorySlug,
    product.categoryName,
    lang
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="font-mono text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text-primary)]">
          {t.home}
        </Link>{" "}
        /{" "}
        <Link
          href={`/catalogo?categoria=${product.categorySlug}`}
          className="hover:text-[var(--text-primary)]"
        >
          {catName}
        </Link>{" "}
        / <span className="text-[var(--text-primary)]">{translated.name}</span>
      </nav>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <ToolLogo
              src={product.imageUrl}
              alt={translated.name}
              size="lg"
              className="border-[#739AF9]/40"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">{catName}</Badge>
                {translated.platformBadge && (
                  <Badge variant="default">{translated.platformBadge}</Badge>
                )}
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {translated.name}
              </h1>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                {translated.shortDescription}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)]">
              {t.descriptionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {translated.description}
            </p>
          </div>

          {translated.activationSteps.length > 0 && (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6">
              <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)]">
                {t.activationTitle}
              </h2>
              <ol className="mt-4 space-y-3">
                {translated.activationSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] font-mono text-xs text-[var(--text-primary)]">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-[var(--text-secondary)]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {translated.warrantyTerms && (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#739AF9] mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  {t.warrantyTitle} ({formatWarrantyI18n(product.warrantyDays, lang)})
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {translated.warrantyTerms}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <ProductDetailClient
              productId={product.id}
              productName={translated.name}
              slug={product.slug}
              imageUrl={product.imageUrl}
              deliveryType={product.deliveryType}
              warrantyDays={product.warrantyDays}
              variants={variants}
            />
          </div>
        </div>
      </div>

      {relatedCards.length > 0 && (
        <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {t.relatedTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCards.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
