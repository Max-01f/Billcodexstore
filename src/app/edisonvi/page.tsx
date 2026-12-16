import type { Metadata } from "next";
import Link from "next/link";
import { LogOut, Shield } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import {
  AdminTabsClient,
  type AdminProductRow,
  type AdminHeroSlideRow,
} from "@/components/admin/admin-tabs-client";

export const metadata: Metadata = {
  title: "Acceso Privado",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function EdisonviAdminPage() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!session?.user?.id || role !== "ADMIN") {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16">
        <div className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-2xl">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#739AF9]">
            <Shield className="h-3.5 w-3.5" />
            Acceso Restringido
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Panel Administrativo
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Uso exclusivo para administración de BillCodex.
          </p>

          <AdminLoginForm />
        </div>
      </div>
    );
  }

  const [productsRaw, categories, slidesRaw, couponsRaw] =
    await Promise.all([
      prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { name: true } },
          variants: {
            where: { isActive: true },
            orderBy: { sortOrder: "asc" },
          },
        },
      }),
      prisma.category.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        select: { id: true, name: true },
      }),
      prisma.heroSlide.findMany({
        orderBy: { sortOrder: "asc" },
      }),
      prisma.coupon.findMany({
        orderBy: { createdAt: "desc" },
        take: 15,
      }),
    ]);

  const productRows: AdminProductRow[] = productsRaw.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    categoryId: p.categoryId,
    categoryName: p.category.name,
    shortDescription: p.shortDescription,
    description: p.description,
    imageUrl: p.images[0] ?? null,
    bannerImage: p.bannerImage ?? null,
    demoVideoUrl: p.demoVideoUrl ?? null,
    demoVideoPosition: p.demoVideoPosition,
    demoVideoSize: p.demoVideoSize,
    demoVideoAlign: p.demoVideoAlign,
    deliveryType: p.deliveryType,
    warrantyDays: p.warrantyDays,
    warrantyTerms: p.warrantyTerms,
    platformBadge: p.platformBadge,
    isFeatured: p.isFeatured,
    isActive: p.isActive,
    isOutOfStock: p.isOutOfStock,
    activationSteps: p.activationSteps,
    variants: p.variants.map((v) => ({
      id: v.id,
      name: v.name,
      accountType: v.accountType,
      durationDays: v.durationDays,
      price: Number(v.price),
      compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : null,
    })),
  }));

  const slideRows: AdminHeroSlideRow[] = slidesRaw.map((s) => ({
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
    sortOrder: s.sortOrder,
    isActive: s.isActive,
  }));

  const couponRows = couponsRaw.map((c) => ({
    id: c.id,
    code: c.code,
    discountType: c.discountType,
    value: Number(c.value),
    usedCount: c.usedCount,
    maxUses: c.maxUses,
    isActive: c.isActive,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
            Administración · BillCodex
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Panel de Control
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="outline" size="sm" asChild>
            <Link href="/">Ver Tienda</Link>
          </Button>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/edisonvi" });
            }}
          >
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
              Cerrar Sesión
            </Button>
          </form>
        </div>
      </div>

      <AdminTabsClient
        products={productRows}
        categories={categories}
        slides={slideRows}
        coupons={couponRows}
      />
    </div>
  );
}
