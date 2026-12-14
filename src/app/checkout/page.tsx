"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { useLanguageStore } from "@/store/language-store";
import { formatPrice } from "@/lib/currency";
import { buildWhatsAppCartUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { ToolLogo } from "@/components/ui/tool-logo";

export default function CheckoutPage() {
  const { items, couponCode, discountUsd } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);
  const lang = useLanguageStore((s) => s.lang);
  const isEn = lang === "en";

  const subtotalPen = items.reduce(
    (acc, item) => acc + item.priceUsd * item.quantity,
    0
  );
  const totalPen = Math.max(0, subtotalPen - discountUsd);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          {isEn ? "Your cart is empty" : "No hay productos en tu carrito"}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {isEn
            ? "Add a license or subscription before checking out."
            : "Agrega una licencia o suscripción antes de finalizar tu pedido."}
        </p>
        <Button className="mt-6" asChild>
          <Link href="/catalogo">
            {isEn ? "Go to Catalog" : "Ir al Catálogo"}
          </Link>
        </Button>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppCartUrl({
    items,
    currency,
    lang,
    couponCode,
    discountUsd,
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
        Checkout Directo · BillCodex
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
        {isEn ? "Order Summary" : "Resumen del Pedido"}
      </h1>

      <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-5">
        <div className="divide-y divide-[var(--border-subtle)]">
          {items.map((item) => (
            <div
              key={item.variantId}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ToolLogo
                  src={item.imageUrl}
                  alt={item.productName}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="font-medium text-[var(--text-primary)] truncate">
                    {item.productName}{" "}
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      x{item.quantity}
                    </span>
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {item.variantName}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-mono font-medium text-[var(--text-primary)]">
                {formatPrice(item.priceUsd * item.quantity, currency)}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
          <div className="flex justify-between text-[var(--text-secondary)]">
            <span>{isEn ? "Subtotal" : "Subtotal"}</span>
            <span className="font-mono">{formatPrice(subtotalPen, currency)}</span>
          </div>
          {discountUsd > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>
                {isEn ? "Discount" : "Descuento"} ({couponCode})
              </span>
              <span className="font-mono">
                -{formatPrice(discountUsd, currency)}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 text-base font-semibold text-[var(--text-primary)]">
            <span>{isEn ? "Total" : "Total a Pagar"}</span>
            <span className="font-mono">{formatPrice(totalPen, currency)}</span>
          </div>
        </div>

        <Button size="lg" className="w-full" asChild>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" />
            {isEn
              ? `Complete order on WhatsApp (${WHATSAPP_DISPLAY})`
              : `Completar pedido por WhatsApp (${WHATSAPP_DISPLAY})`}
          </a>
        </Button>
      </div>
    </div>
  );
}
