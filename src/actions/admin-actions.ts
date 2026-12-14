"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { encryptCredential } from "@/lib/crypto";
import { uploadProductImage } from "@/lib/supabase-admin";
import { AccountType, DeliveryType, DiscountType } from "@prisma/client";

async function requireAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session?.user?.id || role !== "ADMIN") {
    throw new Error("Acceso denegado: se requiere rol ADMIN.");
  }
  return session.user;
}

export async function uploadPublicProductAssetAction(formData: FormData) {
  await requireAdmin();
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) {
    return { ok: false, error: "Archivo vacío o inválido." };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { ok: false, error: "La imagen no debe superar los 5 MB." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const url = await uploadProductImage(
    buffer,
    safeName,
    file.type || "image/png"
  );

  return { ok: true, url };
}

const variantInputSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  accountType: z.nativeEnum(AccountType),
  durationDays: z.coerce.number().int().min(1),
  price: z.coerce.number().positive(),
  compareAtPrice: z.coerce.number().positive().nullable().optional(),
});

const productUpsertSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2).max(120),
  slug: z.string().min(2).max(120),
  categoryId: z.string().min(1),
  shortDescription: z.string().min(4).max(280),
  description: z.string().min(4),
  imageUrl: z.string().optional().nullable(),
  deliveryType: z.nativeEnum(DeliveryType),
  warrantyDays: z.coerce.number().int().min(0),
  warrantyTerms: z.string().optional().nullable(),
  platformBadge: z.string().optional().nullable(),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  activationSteps: z.array(z.string()),
  variants: z.array(variantInputSchema).min(1),
});

export async function upsertProductAction(rawInput: unknown) {
  await requireAdmin();
  const parsed = productUpsertSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Datos del producto inválidos.",
    };
  }

  const data = parsed.data;
  const cleanSlug = data.slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");

  const images = data.imageUrl ? [data.imageUrl] : [];

  await prisma.$transaction(async (tx) => {
    let productId = data.id;

    if (productId) {
      await tx.product.update({
        where: { id: productId },
        data: {
          name: data.name.trim(),
          slug: cleanSlug,
          categoryId: data.categoryId,
          shortDescription: data.shortDescription.trim(),
          description: data.description.trim(),
          images,
          deliveryType: data.deliveryType,
          warrantyDays: data.warrantyDays,
          warrantyTerms: data.warrantyTerms?.trim() || null,
          platformBadge: data.platformBadge?.trim() || null,
          isFeatured: data.isFeatured,
          isActive: data.isActive,
          activationSteps: data.activationSteps.filter((s) => s.trim()),
        },
      });
    } else {
      const created = await tx.product.create({
        data: {
          name: data.name.trim(),
          slug: cleanSlug,
          categoryId: data.categoryId,
          shortDescription: data.shortDescription.trim(),
          description: data.description.trim(),
          images,
          deliveryType: data.deliveryType,
          warrantyDays: data.warrantyDays,
          warrantyTerms: data.warrantyTerms?.trim() || null,
          platformBadge: data.platformBadge?.trim() || null,
          isFeatured: data.isFeatured,
          isActive: data.isActive,
          activationSteps: data.activationSteps.filter((s) => s.trim()),
        },
      });
      productId = created.id;
    }

    const existingVariants = await tx.productVariant.findMany({
      where: { productId },
      select: { id: true },
    });
    const keepIds = data.variants.map((v) => v.id).filter(Boolean) as string[];
    const toDeactivate = existingVariants
      .map((v) => v.id)
      .filter((id) => !keepIds.includes(id));

    if (toDeactivate.length > 0) {
      await tx.productVariant.updateMany({
        where: { id: { in: toDeactivate } },
        data: { isActive: false },
      });
    }

    for (let idx = 0; idx < data.variants.length; idx++) {
      const v = data.variants[idx];
      if (v.id) {
        await tx.productVariant.update({
          where: { id: v.id },
          data: {
            name: v.name.trim(),
            accountType: v.accountType,
            durationDays: v.durationDays,
            price: v.price,
            compareAtPrice: v.compareAtPrice ?? null,
            isActive: true,
            sortOrder: idx + 1,
          },
        });
      } else {
        await tx.productVariant.create({
          data: {
            productId,
            name: v.name.trim(),
            accountType: v.accountType,
            durationDays: v.durationDays,
            price: v.price,
            compareAtPrice: v.compareAtPrice ?? null,
            isActive: true,
            sortOrder: idx + 1,
          },
        });
      }
    }
  });

  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath(`/producto/${cleanSlug}`);
  revalidatePath("/admin");
  return { ok: true };
}

export async function duplicateProductAction(productId: string) {
  await requireAdmin();
  const original = await prisma.product.findUnique({
    where: { id: productId },
    include: { variants: { where: { isActive: true } } },
  });
  if (!original) return { ok: false, error: "Producto no encontrado." };

  const suffix = Math.floor(100 + Math.random() * 900);
  await prisma.product.create({
    data: {
      name: `${original.name} (Copia)`,
      slug: `${original.slug}-copia-${suffix}`,
      shortDescription: original.shortDescription,
      description: original.description,
      images: original.images,
      categoryId: original.categoryId,
      isFeatured: false,
      isActive: false,
      deliveryType: original.deliveryType,
      warrantyDays: original.warrantyDays,
      activationSteps: original.activationSteps,
      warrantyTerms: original.warrantyTerms,
      platformBadge: original.platformBadge,
      variants: {
        create: original.variants.map((v) => ({
          name: v.name,
          accountType: v.accountType,
          durationDays: v.durationDays,
          price: v.price,
          compareAtPrice: v.compareAtPrice,
          sortOrder: v.sortOrder,
        })),
      },
    },
  });

  revalidatePath("/admin");
  revalidatePath("/catalogo");
  return { ok: true };
}

export async function deleteProductAction(productId: string) {
  await requireAdmin();
  const orderCount = await prisma.orderItem.count({ where: { productId } });
  if (orderCount > 0) {
    await prisma.product.update({
      where: { id: productId },
      data: { isActive: false, isFeatured: false },
    });
    revalidatePath("/");
    revalidatePath("/catalogo");
    revalidatePath("/admin");
    return {
      ok: true,
      archived: true,
      message: "El producto tiene pedidos históricos; se desactivó para proteger el historial.",
    };
  }

  await prisma.product.delete({ where: { id: productId } });
  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath("/admin");
  return { ok: true, archived: false };
}

const slideSchema = z.object({
  id: z.string().optional(),
  badge: z.string().min(1).max(80),
  title: z.string().min(2).max(160),
  description: z.string().min(4).max(500),
  priceText: z.string().optional().nullable(),
  compareText: z.string().optional().nullable(),
  ctaText: z.string().min(1).max(60),
  ctaHref: z.string().min(1).max(200),
  secondaryText: z.string().optional().nullable(),
  secondaryHref: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  mobileImageUrl: z.string().optional().nullable(),
  trustTags: z.array(z.string()),
  accentColor: z.string().default("#739AF9"),
  sortOrder: z.coerce.number().int().default(1),
  isActive: z.boolean().default(true),
});

export async function upsertHeroSlideAction(rawInput: unknown) {
  await requireAdmin();
  const parsed = slideSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Datos del slide inválidos.",
    };
  }

  const d = parsed.data;
  if (d.id) {
    await prisma.heroSlide.update({
      where: { id: d.id },
      data: {
        badge: d.badge,
        title: d.title,
        description: d.description,
        priceText: d.priceText || null,
        compareText: d.compareText || null,
        ctaText: d.ctaText,
        ctaHref: d.ctaHref,
        secondaryText: d.secondaryText || null,
        secondaryHref: d.secondaryHref || null,
        imageUrl: d.imageUrl || null,
        mobileImageUrl: d.mobileImageUrl || null,
        trustTags: d.trustTags.filter((t) => t.trim()),
        accentColor: d.accentColor || "#739AF9",
        sortOrder: d.sortOrder,
        isActive: d.isActive,
      },
    });
  } else {
    await prisma.heroSlide.create({
      data: {
        badge: d.badge,
        title: d.title,
        description: d.description,
        priceText: d.priceText || null,
        compareText: d.compareText || null,
        ctaText: d.ctaText,
        ctaHref: d.ctaHref,
        secondaryText: d.secondaryText || null,
        secondaryHref: d.secondaryHref || null,
        imageUrl: d.imageUrl || null,
        mobileImageUrl: d.mobileImageUrl || null,
        trustTags: d.trustTags.filter((t) => t.trim()),
        accentColor: d.accentColor || "#739AF9",
        sortOrder: d.sortOrder,
        isActive: d.isActive,
      },
    });
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteHeroSlideAction(slideId: string) {
  await requireAdmin();
  await prisma.heroSlide.delete({ where: { id: slideId } });
  revalidatePath("/");
  revalidatePath("/admin");
  return { ok: true };
}

export async function toggleHeroSlideActiveAction(
  slideId: string,
  isActive: boolean
) {
  await requireAdmin();
  await prisma.heroSlide.update({
    where: { id: slideId },
    data: { isActive },
  });
  revalidatePath("/");
  revalidatePath("/admin");
  return { ok: true };
}

export async function approveOrderAndDeliverAction(formData: FormData) {
  await requireAdmin();
  const orderId = String(formData.get("orderId") || "");
  if (!orderId) return;

  await prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });

    if (!order || order.status === "COMPLETED") return;

    const now = new Date();
    for (const item of order.items) {
      const availableCreds = await tx.digitalInventory.findMany({
        where: { variantId: item.variantId, isSold: false },
        take: item.quantity,
        orderBy: { createdAt: "asc" },
      });

      if (availableCreds.length > 0) {
        await tx.digitalInventory.updateMany({
          where: { id: { in: availableCreds.map((c) => c.id) } },
          data: {
            isSold: true,
            soldAt: now,
            orderItemId: item.id,
          },
        });
      }

      const expiresAt = new Date(
        now.getTime() + item.durationDays * 24 * 60 * 60 * 1000
      );

      await tx.orderItem.update({
        where: { id: item.id },
        data: {
          subscriptionExpiresAt: expiresAt,
          warrantyEndsAt: expiresAt,
        },
      });
    }

    await tx.order.update({
      where: { id: orderId },
      data: {
        status: "COMPLETED",
        paidAt: now,
      },
    });
  });

  revalidatePath("/admin");
  revalidatePath("/cuenta");
}

export async function addInventoryStockAction(formData: FormData) {
  await requireAdmin();
  const variantId = String(formData.get("variantId") || "");
  const rawLines = String(formData.get("credentials") || "");

  const lines = rawLines
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (!variantId || lines.length === 0) return;

  const encryptedRows = lines.map((line) => {
    const enc = encryptCredential(line);
    return {
      variantId,
      credentialData: enc.credentialData,
      iv: enc.iv,
      authTag: enc.authTag,
      isSold: false,
    };
  });

  await prisma.digitalInventory.createMany({ data: encryptedRows });

  revalidatePath("/admin");
  revalidatePath("/catalogo");
}

const couponSchema = z.object({
  code: z.string().min(3).max(32),
  discountType: z.nativeEnum(DiscountType),
  value: z.coerce.number().positive(),
  maxUses: z.coerce.number().int().positive().optional(),
});

export async function createCouponAction(formData: FormData) {
  await requireAdmin();

  const parsed = couponSchema.safeParse({
    code: String(formData.get("code") || "").toUpperCase().trim(),
    discountType: formData.get("discountType") || "PERCENTAGE",
    value: formData.get("value"),
    maxUses: formData.get("maxUses") || undefined,
  });

  if (!parsed.success) return;

  await prisma.coupon.upsert({
    where: { code: parsed.data.code },
    update: {
      discountType: parsed.data.discountType,
      value: parsed.data.value,
      maxUses: parsed.data.maxUses ?? null,
      isActive: true,
    },
    create: {
      code: parsed.data.code,
      discountType: parsed.data.discountType,
      value: parsed.data.value,
      maxUses: parsed.data.maxUses ?? null,
      isActive: true,
    },
  });

  revalidatePath("/admin");
}
