"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolLogo } from "@/components/ui/tool-logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { buildWhatsAppProductUrl } from "@/lib/whatsapp";
import { useLanguageStore } from "@/store/language-store";

export interface HeroSlideData {
  id: string;
  badge: string;
  title: string;
  description: string;
  priceText: string | null;
  compareText: string | null;
  ctaText: string;
  ctaHref: string;
  secondaryText: string | null;
  secondaryHref: string | null;
  imageUrl: string | null;
  mobileImageUrl?: string | null;
  trustTags: string[];
  accentColor: string;
}

const AUTOPLAY_MS = 5500;

export function HeroCarousel({ slides }: { slides: HeroSlideData[] }) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const touchStartX = React.useRef<number | null>(null);
  const lang = useLanguageStore((s) => s.lang);

  const count = slides.length;
  const active = slides[index] ?? slides[0];

  const nextSlide = React.useCallback(() => {
    if (count <= 1) return;
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prevSlide = React.useCallback(() => {
    if (count <= 1) return;
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  React.useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(nextSlide, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, count, nextSlide]);

  if (!active) return null;

  const accent = active.accentColor || "#739AF9";
  const isFullBanner = Boolean(
    active.mobileImageUrl || active.imageUrl?.startsWith("/banners/")
  );

  const waUrl = buildWhatsAppProductUrl({
    productName: active.title,
    variantName: active.badge,
    priceText: active.priceText || undefined,
    lang,
    productUrl: active.ctaHref,
  });

  const primaryLabel =
    lang === "en" ? "Buy via WhatsApp" : active.ctaText || "Adquirir por WhatsApp";
  const secondaryLabel =
    lang === "en" ? "View details" : active.secondaryText || "Ver detalles";

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-4 pb-6 sm:pt-6 sm:pb-8">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = touchStartX.current - endX;
            if (diff > 45) nextSlide();
            else if (diff < -45) prevSlide();
            touchStartX.current = null;
          }}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--border-strong)] bg-[#070B14] shadow-[0_20px_64px_rgba(0,0,0,0.55)]"
        >
          <AnimatePresence mode="wait">
            {isFullBanner ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full"
              >
                {/* Contenedor de imagen con flechas centradas sobre la imagen */}
                <div className="relative w-full">
                  {active.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={active.imageUrl}
                      alt={active.title}
                      className="hidden sm:block w-full aspect-[2.5/1] max-h-[500px] object-cover select-none"
                    />
                  )}

                  {(active.mobileImageUrl || active.imageUrl) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={active.mobileImageUrl || active.imageUrl || ""}
                      alt={active.title}
                      className="block sm:hidden w-full aspect-square object-cover select-none"
                    />
                  )}

                  {/* Gradiente solo en Desktop para botones flotantes */}
                  <div className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                  {/* Botones Desktop flotando abajo a la izquierda */}
                  <div className="hidden sm:flex absolute inset-x-0 bottom-6 z-20 flex-wrap items-center justify-start gap-2.5 px-10">
                    <Button size="default" asChild>
                      <a href={waUrl} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="h-4 w-4" />
                        {primaryLabel}
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="default"
                      className="border-white/25 bg-black/55 text-white backdrop-blur-md hover:bg-black/75"
                      asChild
                    >
                      <Link href={active.secondaryHref || active.ctaHref}>
                        {secondaryLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  {/* Flechas centradas en la imagen */}
                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Anuncio anterior"
                        className="flex absolute left-2.5 sm:left-3 top-1/2 z-30 h-8 w-8 sm:h-9 sm:w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white/90 backdrop-blur-md transition-all hover:border-[#739AF9] hover:text-white cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Siguiente anuncio"
                        className="flex absolute right-2.5 sm:right-3 top-1/2 z-30 h-8 w-8 sm:h-9 sm:w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white/90 backdrop-blur-md transition-all hover:border-[#739AF9] hover:text-white cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* En Móvil: botones ordenados DEBAJO de la imagen sin tapar nada */}
                <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 border-t border-white/10 bg-[#0B1120] px-3.5 py-3.5">
                  <Button size="sm" className="flex-1 min-w-[160px]" asChild>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-4 w-4" />
                      {primaryLabel}
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href={active.secondaryHref || active.ctaHref}>
                      {secondaryLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:px-14 lg:py-14 transform-gpu"
              >
                <div className="space-y-5 lg:col-span-7">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-medium tracking-wide"
                    style={{
                      borderColor: `${accent}55`,
                      backgroundColor: `${accent}18`,
                      color: "#DCE7FF",
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
                    {active.badge}
                  </span>

                  <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                    {active.title}
                  </h1>

                  <p className="max-w-xl text-sm leading-relaxed text-[#A5B4CF] sm:text-base">
                    {active.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button size="lg" asChild>
                      <a href={waUrl} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="h-4 w-4" />
                        {primaryLabel}
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-white/15 bg-white/5 text-white hover:bg-white/10"
                      asChild
                    >
                      <Link href={active.secondaryHref || active.ctaHref}>
                        {secondaryLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="flex justify-center lg:col-span-5">
                  <div className="relative w-full max-w-sm rounded-3xl border border-white/15 bg-[#0F172A]/90 p-6 shadow-[0_20px_50px_rgba(115,154,249,0.18)]">
                    <div className="flex flex-col items-center text-center">
                      <ToolLogo
                        src={active.imageUrl}
                        alt={active.title}
                        size="xl"
                        className="border-[#739AF9]/40 shadow-[0_0_40px_rgba(115,154,249,0.22)]"
                      />
                      <div className="mt-5 flex flex-wrap justify-center gap-2">
                        {active.trustTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#739AF9]/25 bg-[#739AF9]/10 px-3 py-1 font-mono text-[11px] text-[#DCE7FF]"
                          >
                            <ShieldCheck className="h-3 w-3 text-[#739AF9]" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex w-full items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-2.5 font-mono text-xs text-[#A5B4CF]">
                        <span className="inline-flex items-center gap-1.5">
                          <Zap className="h-3.5 w-3.5 text-[#739AF9]" />
                          BillCodex
                        </span>
                        <span className="text-emerald-400">● Online</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Barra de Progreso de Autoplay */}
          {count > 1 && (
            <div className="relative z-30 h-1 bg-white/15">
              <motion.div
                key={`${index}-${paused}`}
                initial={{ width: "0%" }}
                animate={{ width: paused ? "0%" : "100%" }}
                transition={{
                  duration: paused ? 0 : AUTOPLAY_MS / 1000,
                  ease: "linear",
                }}
                className="h-full bg-gradient-to-r from-[#739AF9] to-[#9DB9FC]"
              />
            </div>
          )}
        </div>

        {/* Indicadores clicables debajo */}
        {count > 1 && (
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ir al anuncio ${i + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index
                    ? "w-7 bg-[#739AF9]"
                    : "w-2 bg-[var(--border-strong)] hover:bg-[#739AF9]/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
