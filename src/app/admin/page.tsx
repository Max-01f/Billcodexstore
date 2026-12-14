import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPaymentProofSignedUrl } from "@/lib/supabase-admin";
import { formatShortDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  AdminTabsClient,
  type AdminOrderRow,
  type AdminProductRow,
  type AdminHeroSlideRow,
} from "@/components/admin/admin-tabs-client";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!session?.user?.id) redirect("/login");
  if (role !== "ADMIN") redirect("/cuenta");

  const [orders, productsRaw, categories, slidesRaw, couponsRaw] =
    await Promise.all([
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 25,
      }),
      prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { name: true } },
          variants: {
            where: { isActive: true },
            orderBy: { sortOrder: "asc" },
            include: {
              _count: { select: { inventory: { where: { isSold: false } } } },
            },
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

  const orderRows: AdminOrderRow[] = await Promise.all(
    orders.map(async (order) => {
      let signedProofUrl: string | null = null;
      if (order.paymentProofUrl) {
        try {
          signedProofUrl = await getPaymentProofSignedUrl(
            order.paymentProofUrl,
            3600
          );
        } catch {
          signedProofUrl = null;
        }
      }
      return {
        id: order.id,
        orderNumber: order.orderNumber,
        customerEmail: order.customerEmail,
        paymentMethod: order.paymentMethod,
        totalUsd: Number(order.total),
        status: order.status,
        createdAt: formatShortDate(order.createdAt),
        signedProofUrl,
      };
    })
  );

  const productRows: AdminProductRow[] = productsRaw.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    categoryId: p.categoryId,
    categoryName: p.category.name,
    shortDescription: p.shortDescription,
    description: p.description,
    imageUrl: p.images[0] ?? null,
    deliveryType: p.deliveryType,
    warrantyDays: p.warrantyDays,
    warrantyTerms: p.warrantyTerms,
    platformBadge: p.platformBadge,
    isFeatured: p.isFeatured,
    isActive: p.isActive,
    activationSteps: p.activationSteps,
    variants: p.variants.map((v) => ({
      id: v.id,
      name: v.name,
      accountType: v.accountType,
      durationDays: v.durationDays,
      price: Number(v.price),
      compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : null,
      stockCount: v._count.inventory,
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

  const completedRevenue = orders
    .filter((o) => o.status === "COMPLETED")
    .reduce((acc, o) => acc + Number(o.total), 0);

  const pendingOrdersCount = orders.filter(
    (o) => o.status === "PENDING" || o.status === "VERIFYING_PAYMENT"
  ).length;

  const lowStockCount = productRows
    .filter((p) => p.deliveryType === "AUTO")
    .flatMap((p) => p.variants)
    .filter((v) => v.stockCount <= 2).length;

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
              await signOut({ redirectTo: "/" });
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
        orders={orderRows}
        products={productRows}
        categories={categories}
        slides={slideRows}
        coupons={couponRows}
        completedRevenue={completedRevenue}
        pendingOrdersCount={pendingOrdersCount}
        lowStockCount={lowStockCount}
      />
    </div>
  );
}
