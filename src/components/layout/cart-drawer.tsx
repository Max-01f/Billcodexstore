"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Zap,
  Tag,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { useLanguageStore } from "@/store/language-store";
import { formatPrice } from "@/lib/currency";
import { DICTIONARY } from "@/lib/i18n";
import { buildWhatsAppCartUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToolLogo } from "@/components/ui/tool-logo";
import { toast } from "sonner";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setOpen,
    removeItem,
    updateQuantity,
    couponCode,
    discountUsd,
    applyCoupon,
  } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].cart;
  const tc = DICTIONARY[lang].card;
  const [couponInput, setCouponInput] = React.useState("");

  const subtotalUsd = items.reduce(
    (acc, item) => acc + item.priceUsd * item.quantity,
    0
  );
  const totalUsd = Math.max(0, subtotalUsd - discountUsd);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (code === "BILLCODEX10") {
      const discount = Number((subtotalUsd * 0.1).toFixed(2));
      applyCoupon(code, discount);
      toast.success("Cupón BILLCODEX10 aplicado (10% OFF)");
      setCouponInput("");
    } else {
      toast.error("Cupón inválido o expirado");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-2xl"
            aria-label="Carrito de compras"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[var(--text-primary)]" />
                <h2 className="text-base font-semibold tracking-tight">
                  {t.title}
                </h2>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
                  {items.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                aria-label="Cerrar carrito"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-16">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
                    <ShoppingBag className="h-6 w-6 text-[var(--text-secondary)]" />
                  </div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {t.emptyTitle}
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[var(--text-secondary)]">
                    {t.emptyDesc}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-6"
                    onClick={() => setOpen(false)}
                    asChild
                  >
                    <Link href="/catalogo">{t.explore}</Link>
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.variantId}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <ToolLogo
                          src={item.imageUrl}
                          alt={item.productName}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <Link
                            href={`/producto/${item.slug}`}
                            onClick={() => setOpen(false)}
                            className="text-sm font-semibold text-[var(--text-primary)] hover:text-[#739AF9] transition-colors line-clamp-1"
                          >
                            {item.productName}
                          </Link>
                          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                            {item.variantName}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <Badge variant="brand">
                              <Zap className="h-3 w-3" />
                              {item.deliveryType === "AUTO"
                                ? tc.instant
                                : tc.assisted}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="text-[var(--text-muted)] hover:text-red-400 transition-colors cursor-pointer"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                      <div className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5">
                        <button
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] cursor-pointer"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] cursor-pointer"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {formatPrice(item.priceUsd * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder={t.couponPlaceholder}
                      className="h-9 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] pl-9 pr-3 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                    />
                  </div>
                  <Button type="submit" variant="outline" size="sm">
                    {t.apply}
                  </Button>
                </form>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[var(--text-secondary)]">
                    <span>{t.subtotal}</span>
                    <span className="font-mono">
                      {formatPrice(subtotalUsd, currency)}
                    </span>
                  </div>
                  {discountUsd > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>{t.discount} ({couponCode})</span>
                      <span className="font-mono">
                        -{formatPrice(discountUsd, currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2 text-base font-semibold text-[var(--text-primary)]">
                    <span>{t.total}</span>
                    <span className="font-mono">
                      {formatPrice(totalUsd, currency)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full" size="lg" asChild>
                    <a
                      href={buildWhatsAppCartUrl({
                        items,
                        currency,
                        lang,
                        couponCode,
                        discountUsd,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {t.checkoutWhatsApp}
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    size="sm"
                    asChild
                  >
                    <Link href="/checkout" onClick={() => setOpen(false)}>
                      {t.checkoutWeb}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
