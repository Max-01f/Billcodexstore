"use client";

import * as React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Zap,
  ZoomIn,
  X,
  Clock,
  Sparkles,
  PlayCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ToolLogo } from "@/components/ui/tool-logo";
import {
  ProductDetailClient,
  type VariantOption,
} from "@/components/storefront/product-detail-client";
import {
  ProductCard,
  type ProductCardData,
} from "@/components/storefront/product-card";
import { useLanguageStore } from "@/store/language-store";
import {
  DICTIONARY,
  formatWarrantyI18n,
  translateCategoryName,
} from "@/lib/i18n";
import { translateProduct, translateVariantName } from "@/lib/product-i18n";

interface ProductDetailViewProps {
  product: {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    imageUrl: string | null;
    bannerImage?: string | null;
    demoVideoUrl?: string | null;
    demoVideoPosition?: string;
    demoVideoSize?: string;
    demoVideoAlign?: string;
    platformBadge: string | null;
    deliveryType: "AUTO" | "MANUAL";
    warrantyDays: number;
    isOutOfStock?: boolean;
    warrantyTerms: string | null;
    activationSteps: string[];
    categoryName: string;
    categorySlug: string;
  };
  variants: VariantOption[];
  relatedCards: ProductCardData[];
}

type DetailTab = "included" | "delivery" | "warranty" | "video";

function getVideoEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith("/shorts/")) {
        return `https://www.youtube.com/embed/${u.pathname.replace("/shorts/", "")}`;
      }
      if (u.pathname.startsWith("/embed/")) return url;
    }
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.replace("/", "");
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

function DemoVideoBlock({
  url,
  size = "medium",
  align = "center",
  title,
}: {
  url: string;
  size?: string;
  align?: string;
  title: string;
}) {
  const embedUrl = getVideoEmbedUrl(url);
  const alignClass =
    align === "left"
      ? "justify-start"
      : align === "right"
        ? "justify-end"
        : "justify-center";
  const sizeClass =
    size === "vertical"
      ? "w-full max-w-[280px] aspect-[9/16]"
      : size === "compact"
        ? "w-full sm:w-1/2 aspect-video"
        : size === "medium"
          ? "w-full sm:w-3/4 aspect-video"
          : "w-full aspect-video";

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#739AF9]">
        <PlayCircle className="h-4 w-4" />
        <span>{title}</span>
      </div>
      <div className={`flex ${alignClass}`}>
        <div
          className={`${sizeClass} overflow-hidden rounded-xl border border-white/10 bg-black shadow-lg`}
        >
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={url}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-contain bg-black"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailView({
  product,
  variants,
  relatedCards,
}: ProductDetailViewProps) {
  const lang = useLanguageStore((s) => s.lang);
  const t = DICTIONARY[lang].product;
  const tc = DICTIONARY[lang].card;

  const [activeTab, setActiveTab] = React.useState<DetailTab>("included");
  const [zoomOpen, setZoomOpen] = React.useState(false);

  React.useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const translated = translateProduct(
    product.slug,
    {
      name: product.name,
      platformBadge: product.platformBadge ?? undefined,
      shortDescription: product.shortDescription,
      description: product.description,
      activationSteps: product.activationSteps,
      warrantyTerms: product.warrantyTerms || "",
    },
    lang
  );

  const catName = translateCategoryName(
    product.categorySlug,
    product.categoryName,
    lang
  );

  const primaryVariant = variants[0];
  const warrantyText = formatWarrantyI18n(product.warrantyDays, lang);
  const outOfStock = Boolean(product.isOutOfStock);

  // Dividir descripción en viñetas claras sin muros de texto
  const descriptionBullets = React.useMemo(() => {
    const raw = `${translated.shortDescription} ${translated.description}`
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 8);
    return Array.from(new Set(raw));
  }, [translated.shortDescription, translated.description]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--text-primary)]">
          {t.home}
        </Link>
        <span>/</span>
        <Link
          href={`/catalogo?categoria=${product.categorySlug}`}
          className="hover:text-[var(--text-primary)]"
        >
          {catName}
        </Link>
        <span>/</span>
        <span className="truncate text-[var(--text-primary)]">
          {translated.name}
        </span>
      </nav>

      {/* Grid Principal: Banner + Ficha / Columna de Compra */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Columna Izquierda: Banner 16:9 protagonista + Título + Pestañas */}
        <div className="space-y-6 lg:col-span-7">
          {/* Encabezado limpio del producto */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <ToolLogo
              src={product.imageUrl}
              alt={translated.name}
              size="lg"
              className="border-[#739AF9]/40"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="brand">{catName}</Badge>
                {translated.platformBadge && (
                  <Badge variant="default">{translated.platformBadge}</Badge>
                )}
                {outOfStock ? (
                  <Badge variant="danger" className="gap-1.5 animate-pulse">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-ping" />
                    {tc.outOfStock}
                  </Badge>
                ) : (
                  <Badge variant="success">{warrantyText}</Badge>
                )}
              </div>
              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                {translated.name}
              </h1>
            </div>
          </div>

          {/* Video Demo: Arriba del banner */}
          {product.demoVideoUrl &&
            product.demoVideoPosition === "above-banner" && (
              <DemoVideoBlock
                url={product.demoVideoUrl}
                size={product.demoVideoSize}
                align={product.demoVideoAlign}
                title={t.demoVideoTitle}
              />
            )}

          {/* Visor Protagonista: Banner del Anuncio o Tarjeta Promo Generada */}
          {product.bannerImage ? (
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#739AF9]/30 bg-[#070B13] shadow-[0_12px_40px_rgba(115,154,249,0.14)] cursor-zoom-in"
            >
              <div className={`w-full overflow-hidden bg-[#070B13] ${outOfStock ? "grayscale opacity-75" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.bannerImage}
                  alt={translated.name}
                  className="block w-full h-auto max-h-[420px] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-85" />
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-md">
                <ZoomIn className="h-3.5 w-3.5 text-[#739AF9]" />
                {t.clickToZoom}
              </span>
            </button>
          ) : (
            <div className="relative min-h-[260px] sm:aspect-video w-full overflow-hidden rounded-2xl border border-[#739AF9]/30 bg-gradient-to-br from-[#0F172A] via-[#090D16] to-[#05070B] p-5 sm:p-8 shadow-[0_12px_40px_rgba(115,154,249,0.14)] flex flex-col justify-between gap-4">
              {/* Efectos ambientales BillCodex */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#739AF9]/20 blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#416CE8]/15 blur-[80px]" />
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "radial-gradient(#93B4FC 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#739AF9]/35 bg-[#739AF9]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#93B4FC]">
                  <Sparkles className="h-3 w-3" />
                  {t.officialOffer}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {catName}
                </span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-5 sm:gap-7 py-2">
                <ToolLogo
                  src={product.imageUrl}
                  alt={translated.name}
                  size="xl"
                  className="h-24 w-24 sm:h-32 sm:w-32 border-[#739AF9]/50 shadow-[0_0_32px_rgba(115,154,249,0.28)]"
                />
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl line-clamp-2">
                    {translated.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2">
                    {translated.shortDescription}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                {primaryVariant && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white">
                    <Clock className="h-3.5 w-3.5 text-[#739AF9]" />
                    {translateVariantName(primaryVariant.name, lang)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white">
                  <Zap className="h-3.5 w-3.5 text-[#739AF9]" />
                  {product.deliveryType === "AUTO"
                    ? t.deliveryAutoLabel
                    : t.deliveryManualLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {warrantyText}
                </span>
              </div>
            </div>
          )}

          {/* Video Demo: Debajo del banner */}
          {product.demoVideoUrl &&
            (!product.demoVideoPosition ||
              product.demoVideoPosition === "below-banner") && (
              <DemoVideoBlock
                url={product.demoVideoUrl}
                size={product.demoVideoSize}
                align={product.demoVideoAlign}
                title={t.demoVideoTitle}
              />
            )}

          {/* Pestañas limpias de información */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden">
            <div className="flex flex-wrap border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 gap-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("included")}
                className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "included"
                    ? "bg-[#739AF9] text-white shadow-[0_0_16px_rgba(115,154,249,0.28)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{t.tabIncluded}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("delivery")}
                className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "delivery"
                    ? "bg-[#739AF9] text-white shadow-[0_0_16px_rgba(115,154,249,0.28)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                }`}
              >
                <Zap className="h-4 w-4 shrink-0" />
                <span>{t.tabDelivery}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("warranty")}
                className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "warranty"
                    ? "bg-[#739AF9] text-white shadow-[0_0_16px_rgba(115,154,249,0.28)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                }`}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{t.tabWarranty}</span>
              </button>
              {product.demoVideoUrl &&
                product.demoVideoPosition === "inside-tab" && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("video")}
                    className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "video"
                        ? "bg-[#739AF9] text-white shadow-[0_0_16px_rgba(115,154,249,0.28)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                    }`}
                  >
                    <PlayCircle className="h-4 w-4 shrink-0" />
                    <span>{t.tabVideo}</span>
                  </button>
                )}
            </div>

            <div className="p-5 sm:p-6">
              {activeTab === "included" && (
                <div className="space-y-4">
                  <ul className="space-y-3">
                    {descriptionBullets.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#739AF9]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-1 gap-3 pt-4 border-t border-[var(--border-subtle)] sm:grid-cols-3">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                      <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        {t.durationLabel}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {primaryVariant
                          ? `${primaryVariant.durationDays} ${t.days}`
                          : "—"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                      <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        {t.tabDelivery}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {product.deliveryType === "AUTO"
                          ? tc.instant
                          : tc.assisted}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                      <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        {t.warrantyTitle}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-emerald-400">
                        {warrantyText}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "delivery" && (
                <ol className="space-y-3.5">
                  {(translated.activationSteps.length > 0
                    ? translated.activationSteps
                    : [translated.shortDescription]
                  ).map((step, i) => (
                    <li key={i} className="flex items-start gap-3.5 text-sm">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#739AF9]/50 bg-[#739AF9]/15 font-mono text-xs font-semibold text-[#93B4FC]">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed text-[var(--text-secondary)]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              {activeTab === "warranty" && (
                <div className="rounded-xl border border-[#739AF9]/30 bg-[#739AF9]/[0.06] p-4 sm:p-5 flex items-start gap-3.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#739AF9] mt-0.5" />
                  <div className="space-y-1.5">
                    <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                      {t.warrantyTitle}: {warrantyText}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {translated.warrantyTerms || warrantyText}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "video" &&
                product.demoVideoUrl &&
                product.demoVideoPosition === "inside-tab" && (
                  <DemoVideoBlock
                    url={product.demoVideoUrl}
                    size={product.demoVideoSize}
                    align={product.demoVideoAlign}
                    title={t.demoVideoTitle}
                  />
                )}
            </div>
          </div>

          {/* Video Demo: Debajo de las pestañas */}
          {product.demoVideoUrl &&
            product.demoVideoPosition === "below-tabs" && (
              <DemoVideoBlock
                url={product.demoVideoUrl}
                size={product.demoVideoSize}
                align={product.demoVideoAlign}
                title={t.demoVideoTitle}
              />
            )}
        </div>

        {/* Columna Derecha: Caja de Compra Sticky */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <ProductDetailClient
              productId={product.id}
              productName={translated.name}
              slug={product.slug}
              imageUrl={product.imageUrl}
              deliveryType={product.deliveryType}
              warrantyDays={product.warrantyDays}
              isOutOfStock={outOfStock}
              variants={variants}
            />
          </div>
        </div>
      </div>

      {/* Productos relacionados */}
      {relatedCards.length > 0 && (
        <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
            {t.relatedTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCards.map((card) => (
              <ProductCard key={card.id} product={card} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox para ampliar Banner */}
      {zoomOpen && product.bannerImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Cerrar vista ampliada"
              className="absolute -top-11 right-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.bannerImage}
              alt={translated.name}
              className="w-full max-h-[85vh] rounded-2xl border border-white/15 object-contain bg-[#070B13] shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
