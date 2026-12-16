import type { Metadata } from "next";
import {
  getCachedCategories,
  getCachedActiveProducts,
} from "@/lib/catalog-cache";
import type { ProductCardData } from "@/components/storefront/product-card";
import { CatalogoView } from "@/components/storefront/catalogo-view";

export const metadata: Metadata = {
  title: "Catálogo de Licencias & Suscripciones",
  description:
    "Explora herramientas de IA, diseño, productividad, streaming 4K y VPN con entrega instantánea en BillCodex.",
};

interface CatalogoPageProps {
  searchParams: Promise<{
    q?: string;
    categoria?: string;
    orden?: string;
    duracion?: string;
    precioMax?: string;
  }>;
}

export default async function CatalogoPage({ searchParams }: CatalogoPageProps) {
  const params = await searchParams;
  const q = params.q?.trim().toLowerCase() || "";
  const categoriaSlug = params.categoria || "";
  const orden = params.orden || "popular";
  const duracion = params.duracion ? Number(params.duracion) : undefined;
  const precioMax = params.precioMax ? Number(params.precioMax) : undefined;

  const [categories, allProducts] = await Promise.all([
    getCachedCategories(),
    getCachedActiveProducts(),
  ]);

  const filteredProducts = allProducts.filter((p) => {
    if (categoriaSlug && p.category.slug !== categoriaSlug) return false;
    if (q) {
      const hay = `${p.name} ${p.shortDescription} ${p.platformBadge ?? ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (duracion && !p.variants.some((v) => v.durationDays === duracion)) {
      return false;
    }
    if (precioMax && !p.variants.some((v) => Number(v.price) <= precioMax)) {
      return false;
    }
    return true;
  });

  let cards: ProductCardData[] = filteredProducts.map((p) => {
    const firstVariant =
      (duracion
        ? p.variants.find((v) => v.durationDays === duracion)
        : p.variants[0]) ??
      p.variants[0] ??
      null;

    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      shortDescription: p.shortDescription,
      imageUrl: p.images[0] ?? null,
      platformBadge: p.platformBadge,
      deliveryType: p.deliveryType,
      warrantyDays: p.warrantyDays,
      isOutOfStock: p.isOutOfStock,
      categoryName: p.category.name,
      categorySlug: p.category.slug,
      defaultVariant: firstVariant
        ? {
            id: firstVariant.id,
            name: firstVariant.name,
            priceUsd: Number(firstVariant.price),
            compareAtPriceUsd: firstVariant.compareAtPrice
              ? Number(firstVariant.compareAtPrice)
              : null,
            durationDays: firstVariant.durationDays,
            stockCount: firstVariant._count.inventory,
          }
        : null,
    };
  });

  if (orden === "precio-asc") {
    cards = [...cards].sort(
      (a, b) =>
        (a.defaultVariant?.priceUsd ?? 9999) -
        (b.defaultVariant?.priceUsd ?? 9999)
    );
  } else if (orden === "precio-desc") {
    cards = [...cards].sort(
      (a, b) =>
        (b.defaultVariant?.priceUsd ?? 0) - (a.defaultVariant?.priceUsd ?? 0)
    );
  } else if (orden === "novedades") {
    cards = [...cards].reverse();
  }

  return (
    <CatalogoView
      categories={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        productCount: c._count.products,
      }))}
      cards={cards}
      qRaw={params.q || ""}
      categoriaSlug={categoriaSlug}
      orden={orden}
      duracion={duracion}
      precioMax={precioMax}
    />
  );
}
