"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ShieldCheck, Zap, Headphones } from "lucide-react";
import { useLanguageStore } from "@/store/language-store";
import { DICTIONARY } from "@/lib/i18n";
import { buildWhatsAppSupportUrl } from "@/lib/whatsapp";

const DEVELOPER_NAME = process.env.NEXT_PUBLIC_DEVELOPER_NAME || "Max Codex";
const DEVELOPER_URL =
  process.env.NEXT_PUBLIC_DEVELOPER_URL || "https://maxcodex.dev";

export function Footer() {
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].footer;
  const tn = DICTIONARY[lang].nav;
  const tt = DICTIONARY[lang].trust;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.desc}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-mono text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 text-[#739AF9]" /> {tt.instant}
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#739AF9]" />{" "}
                {tt.warranty}
              </span>
              <span className="inline-flex items-center gap-1">
                <Headphones className="h-3.5 w-3.5 text-[#739AF9]" />{" "}
                {t.support}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]">
              {t.catalogCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link
                  href="/catalogo?categoria=ia-copilotos"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {tn.ai}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=streaming-media"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {tn.streaming}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=diseno-creatividad"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {tn.design}
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=educacion-productividad-seguridad"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {lang === "en"
                    ? "Education & Security"
                    : "Educación & Seguridad"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]">
              {t.platformCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link
                  href="/catalogo"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {tn.catalog}
                </Link>
              </li>
              <li>
                <Link
                  href="/#como-funciona"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {tn.howItWorks}
                </Link>
              </li>
              <li>
                <Link
                  href="/soporte"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {t.support}
                </Link>
              </li>
              <li>
                <a
                  href={buildWhatsAppSupportUrl(undefined, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  WhatsApp (+51 926 011 983)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]">
              {t.legalCol}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link
                  href="/legal/terminos"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {t.terms}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/privacidad"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {t.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/reembolsos"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  {t.refunds}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 sm:flex-row">
          <p className="text-xs text-[var(--text-muted)]">
            © 2026 BillCodex. Todos los derechos reservados.
          </p>

          <p className="text-xs text-[var(--text-secondary)]">
            {t.developedBy}{" "}
            <a
              href={DEVELOPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)] transition-colors"
            >
              {DEVELOPER_NAME}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
