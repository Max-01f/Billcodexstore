import { Send, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { FaqSection } from "@/components/storefront/faq-section";
import { Button } from "@/components/ui/button";
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export default function SoportePage() {
  const telegram =
    process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/billcodex";

  return (
    <div>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
          Centro de Ayuda · BillCodex
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Soporte &amp; Garantías Directas
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          ¿Necesitas ayuda con la activación de tu licencia, soporte técnico o
          hacer válida tu garantía? Escríbenos directo sin crear cuentas.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#739AF9]/40 bg-[var(--surface)] p-6 space-y-4">
            <WhatsAppIcon className="h-7 w-7 text-[#739AF9]" />
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              WhatsApp Directo ({WHATSAPP_DISPLAY})
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Atención inmediata para compras, activaciones o cobertura de
              garantía.
            </p>
            <Button size="sm" asChild>
              <a
                href={buildWhatsAppSupportUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
            </Button>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4">
            <Send className="h-7 w-7 text-[#739AF9]" />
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

        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 shrink-0 text-[#739AF9]" />
          <p className="text-xs text-[var(--text-primary)]">
            Las licencias y cuentas de BillCodex cuentan con garantía según cada
            producto (de 24 horas a 7 días, y 1 año en Canva Pro Edu).
          </p>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
