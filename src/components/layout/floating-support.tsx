"use client";

import * as React from "react";
import { Send, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { useLanguageStore } from "@/store/language-store";

const TELEGRAM_URL =
  process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/billcodex";

export function FloatingSupport() {
  const [open, setOpen] = React.useState(false);
  const lang = useLanguageStore((s) => s.lang);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="w-64 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-2xl"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-[#739AF9]">
              Soporte Directo · WhatsApp
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              ¿Consultas, compras rápidas o garantías? Escríbenos directo al{" "}
              <span className="font-mono text-[var(--text-primary)]">
                {WHATSAPP_DISPLAY}
              </span>
              .
            </p>
            <div className="mt-3 space-y-2">
              <a
                href={buildWhatsAppSupportUrl(undefined, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#739AF9]/40 bg-[#739AF9]/15 px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[#739AF9]/25 transition-colors"
              >
                <span>Abrir WhatsApp</span>
                <WhatsAppIcon className="h-4 w-4 text-[#739AF9]" />
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span>Canal de Telegram</span>
                <Send className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((p) => !p)}
        aria-label="Soporte directo por WhatsApp"
        className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full border border-[#739AF9]/70 bg-gradient-to-br from-[#739AF9] to-[#4B74E6] text-white shadow-[0_0_28px_rgba(115,154,249,0.45)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <WhatsAppIcon className="h-7 w-7" />
        )}
      </button>
    </div>
  );
}
