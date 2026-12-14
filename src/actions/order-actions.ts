"use server";

import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { uploadPaymentProof } from "@/lib/supabase-admin";
import { generateOrderNumber } from "@/lib/utils";
import { CURRENCY_CONFIG, type SupportedCurrency } from "@/lib/currency";
import { PaymentMethod, OrderStatus } from "@prisma/client";

const checkoutItemSchema = z.object({
  variantId: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
});

const checkoutSchema = z.object({
  items: z.array(checkoutItemSchema).min(1, "El carrito está vacío"),
  paymentMethod: z.nativeEnum(PaymentMethod),
  currency: z.enum(["PEN", "USD"]).default("PEN"),
  couponCode: z.string().optional().nullable(),
  paymentReference: z.string().max(120).optional().nullable(),
});

export async function createOrderAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) {
    return {
      ok: false,
      error: "Debes iniciar sesión para completar tu compra.",
      requireAuth: true,
    };
  }
  const userId = session.user.id;
  const customerEmail = session.user.email;

  const { allowed } = await checkRateLimit(
    `checkout:${session.user.id}`,
    8,
    60_000
  );
  if (!allowed) {
    return {
      ok: false,
      error: "Has realizado demasiados intentos de compra. Espera un minuto.",
    };
  }

  let parsedPayload;
  try {
    const rawJson = String(formData.get("payload") || "{}");
    parsedPayload = checkoutSchema.safeParse(JSON.parse(rawJson));
  } catch {
    return { ok: false, error: "Formato de pedido inválido." };
  }

  if (!parsedPayload.success) {
    return {
      ok: false,
      error: parsedPayload.error.issues[0]?.message || "Datos inválidos.",
    };
  }

  const { items, paymentMethod, currency, couponCode, paymentReference } =
    parsedPayload.data;

  const variants = await prisma.productVariant.findMany({
    where: {
      id: { in: items.map((i) => i.variantId) },
      isActive: true,
    },
    include: { product: true },
  });

  if (variants.length === 0) {
    return { ok: false, error: "Los productos seleccionados ya no están disponibles." };
  }

  let subtotalUsd = 0;
  const orderItemsData = items.map((item) => {
    const variant = variants.find((v) => v.id === item.variantId);
    if (!variant) {
      throw new Error(`Variante no encontrada: ${item.variantId}`);
    }
    const unitPrice = Number(variant.price);
    const totalPrice = Number((unitPrice * item.quantity).toFixed(2));
    subtotalUsd += totalPrice;
    return {
      productId: variant.productId,
      variantId: variant.id,
      productName: variant.product.name,
      variantName: variant.name,
      quantity: item.quantity,
      unitPrice,
      totalPrice,
      durationDays: variant.durationDays,
      warrantyDays: variant.product.warrantyDays,
      deliveryType: variant.product.deliveryType,
    };
  });

  // Validar cupón en servidor
  let discountUsd = 0;
  let couponId: string | null = null;
  if (couponCode && couponCode.trim()) {
    const coupon = await prisma.coupon.findUnique({
      where: { code: couponCode.trim().toUpperCase(), isActive: true },
    });
    if (
      coupon &&
      (!coupon.expiresAt || coupon.expiresAt > new Date()) &&
      (!coupon.maxUses || coupon.usedCount < coupon.maxUses)
    ) {
      couponId = coupon.id;
      discountUsd =
        coupon.discountType === "PERCENTAGE"
          ? Number(((subtotalUsd * Number(coupon.value)) / 100).toFixed(2))
          : Math.min(subtotalUsd, Number(coupon.value));
    }
  }

  const totalUsd = Math.max(0, Number((subtotalUsd - discountUsd).toFixed(2)));
  const exchangeRate = CURRENCY_CONFIG[currency as SupportedCurrency].rateFromPen;
  const orderNumber = generateOrderNumber();

  // Subida opcional de comprobante al bucket privado `payment-proofs`
  let paymentProofUrl: string | null = null;
  const proofFile = formData.get("paymentProof") as File | null;
  if (proofFile && proofFile.size > 0) {
    if (proofFile.size > 5 * 1024 * 1024) {
      return { ok: false, error: "El comprobante no debe superar los 5 MB." };
    }
    const buffer = Buffer.from(await proofFile.arrayBuffer());
    paymentProofUrl = await uploadPaymentProof(
      buffer,
      proofFile.name,
      proofFile.type || "image/png",
      orderNumber
    );
  }

  const isManualPayment =
    paymentMethod === "YAPE_PLIN" ||
    paymentMethod === "MANUAL_TRANSFER" ||
    paymentMethod === "MERCADOPAGO" ||
    paymentMethod === "CRYPTO";

  const initialStatus: OrderStatus = isManualPayment
    ? proofFile && proofFile.size > 0
      ? "VERIFYING_PAYMENT"
      : "PENDING"
    : "PENDING";

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber,
        userId,
        customerEmail,
        subtotal: subtotalUsd,
        discountAmount: discountUsd,
        total: totalUsd,
        currency,
        exchangeRate,
        status: initialStatus,
        paymentMethod,
        paymentProofUrl,
        paymentReference: paymentReference || null,
        couponId,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        items: {
          create: orderItemsData.map((oi) => ({
            productId: oi.productId,
            variantId: oi.variantId,
            productName: oi.productName,
            variantName: oi.variantName,
            quantity: oi.quantity,
            unitPrice: oi.unitPrice,
            totalPrice: oi.totalPrice,
            durationDays: oi.durationDays,
          })),
        },
      },
    });

    if (couponId) {
      await tx.coupon.update({
        where: { id: couponId },
        data: { usedCount: { increment: 1 } },
      });
    }

    return created;
  });

  return {
    ok: true,
    orderNumber: order.orderNumber,
    orderId: order.id,
    status: order.status,
  };
}
