"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  Smartphone,
  Wallet,
  UploadCloud,
  Lock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { useLanguageStore } from "@/store/language-store";
import { formatPrice } from "@/lib/currency";
import { buildWhatsAppCartUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { createOrderAction } from "@/actions/order-actions";
import { toast } from "sonner";

type MethodOption =
  | "YAPE_PLIN"
  | "MANUAL_TRANSFER"
  | "STRIPE"
  | "PAYPAL"
  | "CRYPTO";

const METHODS: {
  id: MethodOption;
  label: string;
  desc: string;
  icon: typeof Smartphone;
  requiresProof: boolean;
}[] = [
  {
    id: "YAPE_PLIN",
    label: "Yape / Plin (Perú)",
    desc: "Pago inmediato sin comisiones. Sube tu captura para validación rápida.",
    icon: Smartphone,
    requiresProof: true,
  },
  {
    id: "MANUAL_TRANSFER",
    label: "Transferencia / MercadoPago",
    desc: "Transferencia bancaria local o MercadoPago con comprobante.",
    icon: Wallet,
    requiresProof: true,
  },
  {
    id: "CRYPTO",
    label: "USDT (TRC20) / Cripto",
    desc: "Envía USDT TRC20 y adjunta el hash o captura de transacción.",
    icon: Lock,
    requiresProof: true,
  },
  {
    id: "STRIPE",
    label: "Tarjeta Crédito / Débito (Stripe)",
    desc: "Procesamiento seguro internacional (requiere credenciales Stripe en prod).",
    icon: CreditCard,
    requiresProof: false,
  },
  {
    id: "PAYPAL",
    label: "PayPal",
    desc: "Pago protegido con tu cuenta PayPal.",
    icon: Wallet,
    requiresProof: false,
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, couponCode, discountUsd, clearCart } = useCartStore();
  const currency = useCurrencyStore((s) => s.currency);
  const lang = useLanguageStore((s) => s.lang);

  const [method, setMethod] = React.useState<MethodOption>("YAPE_PLIN");
  const [reference, setReference] = React.useState("");
  const [proofFile, setProofFile] = React.useState<File | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const subtotalUsd = items.reduce(
    (acc, item) => acc + item.priceUsd * item.quantity,
    0
  );
  const totalUsd = Math.max(0, subtotalUsd - discountUsd);
  const activeMethod = METHODS.find((m) => m.id === method)!;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (activeMethod.requiresProof && !proofFile) {
      toast.error("Por favor adjunta la captura o comprobante de pago.");
      return;
    }

    setSubmitting(true);
    const formData = new FormData();
    formData.append(
      "payload",
      JSON.stringify({
        items: items.map((i) => ({
          variantId: i.variantId,
          quantity: i.quantity,
        })),
        paymentMethod: method,
        currency,
        couponCode,
        paymentReference: reference.trim() || undefined,
      })
    );
    if (proofFile) {
      formData.append("paymentProof", proofFile);
    }

    const res = await createOrderAction(formData);
    setSubmitting(false);

    if (!res.ok) {
      toast.error(res.error || "No se pudo procesar el pedido");
      if (res.requireAuth) {
        router.push("/login");
      }
      return;
    }

    clearCart();
    toast.success(`Pedido ${res.orderNumber} registrado correctamente`);
    router.push("/cuenta");
  };

  const handleWhatsAppCheckout = async () => {
    if (items.length === 0) return;

    // Si el usuario tiene sesión activa, intenta registrar pedido PENDING en Supabase para historial en /admin
    let orderNumber: string | undefined;
    try {
      const fd = new FormData();
      fd.append(
        "payload",
        JSON.stringify({
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
          })),
          paymentMethod: method,
          currency,
          couponCode,
          paymentReference: "WHATSAPP_DIRECT",
        })
      );
      const res = await createOrderAction(fd);
      if (res.ok && res.orderNumber) {
        orderNumber = res.orderNumber;
      }
    } catch {
      // Si no hay sesión, continúa directo a WhatsApp sin bloquear al cliente
    }

    const url = buildWhatsAppCartUrl({
      items,
      currency,
      lang,
      couponCode,
      discountUsd,
      orderNumber,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
          No hay productos en tu carrito
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Agrega una licencia o suscripción antes de pasar por caja.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/catalogo">Ir al Catálogo</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
        Checkout Seguro · BillCodex
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Finalizar Compra
      </h1>

      <form
        onSubmit={handleCheckout}
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Métodos de Pago */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)]">
              1. Selecciona tu método de pago
            </h2>

            <div className="space-y-2.5">
              {METHODS.map((m) => {
                const Icon = m.icon;
                const selected = m.id === method;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      selected
                        ? "border-[var(--text-primary)] bg-[var(--bg-secondary)]"
                        : "border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {m.desc}
                      </p>
                    </div>
                    {selected && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {activeMethod.requiresProof && (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
              <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)]">
                2. Sube tu comprobante de pago
              </h2>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono text-xs text-[var(--text-secondary)] space-y-1">
                <p>
                  <strong className="text-[var(--text-primary)]">Yape / Plin:</strong>{" "}
                  {process.env.NEXT_PUBLIC_YAPE_NUMBER || "+51 999 999 999"} (
                  {process.env.NEXT_PUBLIC_YAPE_HOLDER || "BillCodex Digital"})
                </p>
                <p>
                  <strong className="text-[var(--text-primary)]">Monto exacto:</strong>{" "}
                  {formatPrice(totalUsd, currency)}
                </p>
              </div>

              <div>
                <label className="block text-xs font-mono text-[var(--text-secondary)]">
                  Número de operación / Referencia (opcional)
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="Ej. 00482910"
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[var(--text-secondary)]">
                  Captura del comprobante (JPG, PNG o PDF — máx. 5 MB)
                </label>
                <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-6 text-center hover:border-[var(--text-primary)] transition-colors">
                  <UploadCloud className="h-6 w-6 text-[var(--text-secondary)]" />
                  <span className="mt-2 text-xs font-medium text-[var(--text-primary)]">
                    {proofFile
                      ? proofFile.name
                      : "Haz clic para seleccionar archivo"}
                  </span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    className="hidden"
                    onChange={(e) =>
                      setProofFile(e.target.files?.[0] ?? null)
                    }
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Resumen del Pedido */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-5">
            <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-primary)]">
              Resumen del Pedido
            </h2>

            <div className="divide-y divide-[var(--border-subtle)]">
              {items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex items-start justify-between gap-3 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      {item.productName}{" "}
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        x{item.quantity}
                      </span>
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.variantName}
                    </p>
                  </div>
                  <span className="font-mono font-medium text-[var(--text-primary)]">
                    {formatPrice(item.priceUsd * item.quantity, currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Subtotal</span>
                <span className="font-mono">
                  {formatPrice(subtotalUsd, currency)}
                </span>
              </div>
              {discountUsd > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Descuento ({couponCode})</span>
                  <span className="font-mono">
                    -{formatPrice(discountUsd, currency)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 text-base font-semibold text-[var(--text-primary)]">
                <span>Total a Pagar</span>
                <span className="font-mono">
                  {formatPrice(totalUsd, currency)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <Button
                type="button"
                size="lg"
                className="w-full"
                onClick={handleWhatsAppCheckout}
              >
                <WhatsAppIcon className="h-4 w-4" />
                Completar pedido por WhatsApp ({WHATSAPP_DISPLAY})
              </Button>
              <Button
                type="submit"
                variant="outline"
                size="lg"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? "Procesando pedido..." : "Registrar Pedido en Web"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
