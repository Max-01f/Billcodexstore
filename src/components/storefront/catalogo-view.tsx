"use client";

import * as React from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  ProductCard,
  type ProductCardData,
} from "@/components/storefront/product-card";
import { Button } from "@/components/ui/button";
import { useLanguageStore } from "@/store/language-store";
import { translateCategoryName } from "@/lib/i18n";

interface CatalogCategoryItem {
  id: string;
  name: string;
  slug: string;
  productCount: number;
}

interface CatalogoViewProps {
  categories: CatalogCategoryItem[];
  cards: ProductCardData[];
  qRaw: string;
  categoriaSlug: string;
  orden: string;
  duracion?: number;
  precioMax?: number;
}

export function CatalogoView({
  categories,
  cards,
  qRaw,
  categoriaSlug,
  orden,
  duracion,
  precioMax,
}: CatalogoViewProps) {
  const lang = useLanguageStore((s) => s.lang);
  const isEn = lang === "en";
  const [searchQuery, setSearchQuery] = React.useState(qRaw);

  React.useEffect(() => {
    setSearchQuery(qRaw);
  }, [qRaw]);

  const normalizedQuery = React.useMemo(
    () =>
      searchQuery
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""),
    [searchQuery]
  );

  const visibleCards = React.useMemo(() => {
    if (!normalizedQuery) return cards;
    return cards.filter((p) => {
      const haystack = `${p.name} ${p.shortDescription} ${p.categoryName} ${p.platformBadge ?? ""}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return haystack.includes(normalizedQuery);
    });
  }, [cards, normalizedQuery]);

  const buildFilterUrl = (overrides: Record<string, string | undefined>) => {
    const next = new URLSearchParams();
    if (qRaw) next.set("q", qRaw);
    if (categoriaSlug) next.set("categoria", categoriaSlug);
    if (orden && orden !== "popular") next.set("orden", orden);
    if (duracion) next.set("duracion", String(duracion));
    if (precioMax) next.set("precioMax", String(precioMax));

    Object.entries(overrides).forEach(([k, v]) => {
      if (!v) next.delete(k);
      else next.set(k, v);
    });

    const qs = next.toString();
    return qs ? `/catalogo?${qs}` : "/catalogo";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <p className="font-mono text-xs text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--text-primary)]">
            {isEn ? "Home" : "Inicio"}
          </Link>{" "}
          / {isEn ? "Catalog" : "Catálogo"}
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {isEn ? "Digital Catalog" : "Catálogo Digital"}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {visibleCards.length}{" "}
              {isEn
                ? visibleCards.length === 1
                  ? "product available with guaranteed delivery."
                  : "products available with guaranteed delivery."
                : visibleCards.length === 1
                  ? "producto disponible con entrega garantizada."
                  : "productos disponibles con entrega garantizada."}
            </p>
          </div>

          <form
            action="/catalogo"
            method="GET"
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="flex w-full md:max-w-sm gap-2"
          >
            {categoriaSlug && (
              <input type="hidden" name="categoria" value={categoriaSlug} />
            )}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                name="q"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? "Search tool in real time..." : "Buscar herramienta en tiempo real..."}
                className="h-10 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] pl-10 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#739AF9] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={isEn ? "Clear search" : "Limpiar búsqueda"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button type="submit" variant="outline" size="default">
              {isEn ? "Search" : "Buscar"}
            </Button>
          </form>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3 min-w-0">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#739AF9]" />
                {isEn ? "Filters" : "Filtros"}
              </span>
              {(qRaw || categoriaSlug || duracion || precioMax) && (
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3 w-3" />
                  {isEn ? "Clear" : "Limpiar"}
                </Link>
              )}
            </div>

            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {isEn ? "Category" : "Categoría"}
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5 lg:flex-col lg:gap-1">
                <Link
                  href={buildFilterUrl({ categoria: undefined })}
                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm transition-colors lg:w-full min-w-0 ${
                    !categoriaSlug
                      ? "bg-gradient-to-r from-[#739AF9] to-[#4B74E6] text-white font-medium"
                      : "text-[var(--text-secondary)] bg-[var(--bg-secondary)] lg:bg-transparent hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="truncate">{isEn ? "All" : "Todas"}</span>
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={buildFilterUrl({ categoria: cat.slug })}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm transition-colors lg:w-full min-w-0 ${
                      categoriaSlug === cat.slug
                        ? "bg-gradient-to-r from-[#739AF9] to-[#4B74E6] text-white font-medium"
                        : "text-[var(--text-secondary)] bg-[var(--bg-secondary)] lg:bg-transparent hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="truncate">
                      {translateCategoryName(cat.slug, cat.name, lang)}
                    </span>
                    <span className="shrink-0 font-mono text-xs opacity-70">
                      {cat.productCount}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {isEn ? "Duration" : "Duración"}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { label: isEn ? "1 Month" : "1 Mes", days: 30 },
                  { label: isEn ? "3 Months" : "3 Meses", days: 90 },
                  { label: isEn ? "1 Year" : "1 Año", days: 365 },
                ].map((d) => {
                  const active = duracion === d.days;
                  return (
                    <Link
                      key={d.days}
                      href={buildFilterUrl({
                        duracion: active ? undefined : String(d.days),
                      })}
                      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                        active
                          ? "border-transparent bg-[#739AF9] text-white"
                          : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#739AF9]/60"
                      }`}
                    >
                      {d.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {isEn ? "Max Price (PEN)" : "Precio Máximo (PEN)"}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {[15, 30, 70].map((limit) => {
                  const active = precioMax === limit;
                  return (
                    <Link
                      key={limit}
                      href={buildFilterUrl({
                        precioMax: active ? undefined : String(limit),
                      })}
                      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                        active
                          ? "border-transparent bg-[#739AF9] text-white"
                          : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#739AF9]/60"
                      }`}
                    >
                      ≤ S/ {limit}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9 min-w-0">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {[
              { key: "popular", label: isEn ? "Most popular" : "Más populares" },
              { key: "precio-asc", label: isEn ? "Lowest price" : "Menor precio" },
              { key: "precio-desc", label: isEn ? "Highest price" : "Mayor precio" },
              { key: "novedades", label: isEn ? "Newest" : "Novedades" },
            ].map((s) => (
              <Link
                key={s.key}
                href={buildFilterUrl({
                  orden: s.key === "popular" ? undefined : s.key,
                })}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  orden === s.key
                    ? "border-transparent bg-gradient-to-r from-[#739AF9] to-[#4B74E6] text-white font-medium"
                    : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#739AF9]/50"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </div>

          {visibleCards.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-12 text-center">
              <p className="text-base font-medium text-[var(--text-primary)]">
                {isEn
                  ? "No products match these filters"
                  : "No encontramos productos con esos filtros"}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {isEn
                  ? "Try clearing your search or choosing another category."
                  : "Prueba limpiar la búsqueda o seleccionar otra categoría."}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => setSearchQuery("")}
                asChild
              >
                <Link href="/catalogo">
                  {isEn ? "Reset catalog" : "Restablecer catálogo"}
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleCards.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
