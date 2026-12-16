import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { VariantOption } from "@/components/storefront/product-detail-client";
import type { ProductCardData } from "@/components/storefront/product-card";
import { ProductDetailView } from "@/components/storefront/product-detail-view";

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    select: {
      name: true,
      shortDescription: true,
      metaTitle: true,
      metaDescription: true,
    },
  });

  if (!product) {
    return { title: "Producto no encontrado" };
  }

  return {
    title: product.metaTitle || `${product.name} — Licencia Digital`,
    description: product.metaDescription || product.shortDescription,
    alternates: {
      canonical: `/producto/${slug}`,
    },
    openGraph: {
      title: `${product.name} | BillCodex`,
      description: product.shortDescription,
      type: "website",
    },
  };
}

const SLUG_ALIASES: Record<string, string> = {
  "chatgpt-plus": "chatgpt-plus-1-mes-privada",
  "chatgpt-openai": "chatgpt-plus-1-mes-privada",
  "claude-pro": "grok-plus-1-mes",
  "microsoft-365-1tb": "coursera-premium-org-12-meses",
  "nordvpn-complete": "surfshark-vpn-2-meses",
  "nordvpn-premium-1-mes": "surfshark-vpn-2-meses",
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  if (SLUG_ALIASES[slug]) {
    redirect(`/producto/${SLUG_ALIASES[slug]}`);
  }

  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      category: true,
      variants: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        include: {
          _count: { select: { inventory: { where: { isSold: false } } } },
        },
      },
    },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: {
      isActive: true,
      categoryId: product.categoryId,
      id: { not: product.id },
    },
    take: 3,
    include: {
      category: true,
      variants: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        include: {
          _count: { select: { inventory: { where: { isSold: false } } } },
        },
      },
    },
  });

  const variantOptions: VariantOption[] = product.variants.map((v) => ({
    id: v.id,
    name: v.name,
    accountType: v.accountType,
    durationDays: v.durationDays,
    priceUsd: Number(v.price),
    compareAtPriceUsd: v.compareAtPrice ? Number(v.compareAtPrice) : null,
    stockCount: v._count.inventory,
  }));

  const relatedCards: ProductCardData[] = related.map((p) => {
    const first = p.variants[0] ?? null;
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
      defaultVariant: first
        ? {
            id: first.id,
            name: first.name,
            priceUsd: Number(first.price),
            compareAtPriceUsd: first.compareAtPrice
              ? Number(first.compareAtPrice)
              : null,
            durationDays: first.durationDays,
            stockCount: first._count.inventory,
          }
        : null,
    };
  });

  const lowestPrice = variantOptions[0]?.priceUsd ?? 0;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: product.platformBadge || "BillCodex" },
    offers: {
      "@type": "Offer",
      priceCurrency: "PEN",
      price: lowestPrice,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailView
        product={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          shortDescription: product.shortDescription,
          description: product.description,
          imageUrl: product.images[0] ?? null,
          bannerImage: product.bannerImage ?? null,
          demoVideoUrl: product.demoVideoUrl ?? null,
          demoVideoPosition: product.demoVideoPosition,
          demoVideoSize: product.demoVideoSize,
          demoVideoAlign: product.demoVideoAlign,
          platformBadge: product.platformBadge,
          deliveryType: product.deliveryType,
          warrantyDays: product.warrantyDays,
          isOutOfStock: product.isOutOfStock,
          warrantyTerms: product.warrantyTerms,
          activationSteps: product.activationSteps,
          categoryName: product.category.name,
          categorySlug: product.category.slug,
        }}
        variants={variantOptions}
        relatedCards={relatedCards}
      />
    </>
  );
}
