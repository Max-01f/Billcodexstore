"use client";

import { ShoppingBag, KeyRound, ShieldCheck, Check, Cpu } from "lucide-react";
import { useLanguageStore } from "@/store/language-store";
import { DICTIONARY } from "@/lib/i18n";

export function BentoHowItWorks() {
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].howItWorks;

  const steps = [
    {
      step: "01",
      title: t.step1Title,
      description: t.step1Desc,
      icon: ShoppingBag,
    },
    {
      step: "02",
      title: t.step2Title,
      description: t.step2Desc,
      icon: Cpu,
    },
    {
      step: "03",
      title: t.step3Title,
      description: t.step3Desc,
      icon: KeyRound,
    },
  ];

  return (
    <section
      id="como-funciona"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#739AF9]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <Icon className="h-5 w-5 text-[#739AF9]" />
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {lang === "en" ? "STEP" : "PASO"} {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-7">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {t.bento1Tag}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {t.bento1Status}
                </p>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Check className="h-4 w-4" />
              </span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-[var(--text-primary)]">
              {t.bento1Title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {t.bento1Desc}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-7">
            <div className="flex flex-wrap gap-2">
              {[
                lang === "en" ? "24h to 7d Warranty" : "Garantía 24h a 7 días",
                lang === "en" ? "WhatsApp Support" : "Soporte WhatsApp",
                lang === "en" ? "Verified Access" : "Acceso Verificado",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#739AF9]" />
                  {pill}
                </span>
              ))}
            </div>
            <h3 className="mt-6 text-xl font-semibold text-[var(--text-primary)]">
              {t.bento2Title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {t.bento2Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
