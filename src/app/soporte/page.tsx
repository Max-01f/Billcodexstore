import Link from "next/link";
import { Send, ShieldCheck, LifeBuoy, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { FaqSection } from "@/components/storefront/faq-section";
import { Button } from "@/components/ui/button";
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export default function SoportePage() {
  const telegram = process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/billcodex";

  return (
    <div>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
          Centro de Ayuda · BillCodex
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Soporte &amp; Garantías 24/7
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          ¿Necesitas ayuda con la activación de tu licencia, validación de un pago
          local o solicitar garantía? Nuestro equipo responde en minutos.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
            <LifeBuoy className="h-6 w-6 text-[#739AF9]" />
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Tickets en Plataforma
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Reporta cualquier incidencia ligada a tu número de pedido desde tu
              bóveda.
            </p>
            <Button size="sm" asChild>
              <Link href="/cuenta">
                Abrir Ticket
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
            <WhatsAppIcon className="h-6 w-6 text-[#739AF9]" />
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              WhatsApp Directo
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Atención inmediata al {WHATSAPP_DISPLAY} para compras, activación o
              garantías.
            </p>
            <Button variant="outline" size="sm" asChild>
              <a
                href={buildWhatsAppSupportUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir por WhatsApp
              </a>
            </Button>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
            <Send className="h-6 w-6 text-[#739AF9]" />
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Telegram Oficial
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Novedades de stock, reposiciones y soporte directo por Telegram.
            </p>
            <Button variant="outline" size="sm" asChild>
              <a href={telegram} target="_blank" rel="noopener noreferrer">
                Ir a Telegram
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#739AF9]/30 bg-[#739AF9]/10 p-5 flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#739AF9]" />
          <p className="text-xs text-[var(--text-primary)]">
            Las licencias y cuentas de BillCodex cuentan con garantía de 24 horas
            hasta un máximo de 7 días (1 semana) según el producto indicado en
            su ficha.
          </p>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
