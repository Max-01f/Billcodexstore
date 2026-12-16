import { prisma } from "@/lib/prisma";
import {
  HeroCarousel,
  type HeroSlideData,
} from "@/components/storefront/hero-carousel";
import { TrustBarMarquee } from "@/components/storefront/trust-bar-marquee";
import { HomeCatalogTabs } from "@/components/storefront/home-catalog-tabs";
import type { ProductCardData } from "@/components/storefront/product-card";
import { BentoHowItWorks } from "@/components/storefront/bento-how-it-works";
import { FaqSection } from "@/components/storefront/faq-section";

export const revalidate = 60;

export default async function HomePage() {
  const [slidesRaw, categories, productsRaw] = await Promise.all([
    prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, slug: true },
    }),
    prisma.product.findMany({
      where: { isActive: true },
      orderBy: [{ isFeatured: "desc" }, { popularityScore: "desc" }],
      include: {
        category: true,
        variants: {
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          include: {
            _count: {
              select: { inventory: { where: { isSold: false } } },
            },
          },
        },
      },
    }),
  ]);

  const slides: HeroSlideData[] = slidesRaw.map((s) => ({
    id: s.id,
    badge: s.badge,
    title: s.title,
    description: s.description,
    priceText: s.priceText,
    compareText: s.compareText,
    ctaText: s.ctaText,
    ctaHref: s.ctaHref,
    secondaryText: s.secondaryText,
    secondaryHref: s.secondaryHref,
    imageUrl: s.imageUrl,
    mobileImageUrl: s.mobileImageUrl,
    trustTags: s.trustTags,
    accentColor: s.accentColor,
  }));

  const cards: ProductCardData[] = productsRaw.map((p) => {
    const firstVariant = p.variants[0] ?? null;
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

  return (
    <>
      <HeroCarousel slides={slides} />
      <TrustBarMarquee />
      <HomeCatalogTabs categories={categories} products={cards} />
      <BentoHowItWorks />
      <FaqSection />
    </>
  );
}
