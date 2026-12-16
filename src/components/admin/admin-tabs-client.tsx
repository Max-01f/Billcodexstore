"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Tag,
  Plus,
  Pencil,
  Copy,
  Trash2,
  Image as ImageIcon,
  Package,
  X,
  Eye,
  EyeOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToolLogo } from "@/components/ui/tool-logo";
import { ProductIconEditor } from "@/components/admin/product-icon-editor";
import {
  createCouponAction,
  upsertProductAction,
  duplicateProductAction,
  deleteProductAction,
  toggleProductStockAction,
  upsertHeroSlideAction,
  deleteHeroSlideAction,
  toggleHeroSlideActiveAction,
  uploadPublicProductAssetAction,
} from "@/actions/admin-actions";
import { toast } from "sonner";

export interface AdminVariantRow {
  id: string;
  name: string;
  accountType: "PRIVATE" | "SHARED" | "LICENSE_KEY";
  durationDays: number;
  price: number;
  compareAtPrice: number | null;
}

export interface AdminProductRow {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  bannerImage?: string | null;
  demoVideoUrl?: string | null;
  demoVideoPosition?: string;
  demoVideoSize?: string;
  demoVideoAlign?: string;
  deliveryType: "AUTO" | "MANUAL";
  warrantyDays: number;
  warrantyTerms: string | null;
  platformBadge: string | null;
  isFeatured: boolean;
  isActive: boolean;
  isOutOfStock: boolean;
  activationSteps: string[];
  variants: AdminVariantRow[];
}

export interface AdminHeroSlideRow {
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
  sortOrder: number;
  isActive: boolean;
}

export interface AdminCategoryOption {
  id: string;
  name: string;
}

export interface AdminCouponRow {
  id: string;
  code: string;
  discountType: string;
  value: number;
  usedCount: number;
  maxUses: number | null;
  isActive: boolean;
}

interface AdminTabsClientProps {
  products: AdminProductRow[];
  categories: AdminCategoryOption[];
  slides: AdminHeroSlideRow[];
  coupons: AdminCouponRow[];
}

type AdminTab = "products" | "carousel" | "coupons";

export function AdminTabsClient({
  products,
  categories,
  slides,
  coupons,
}: AdminTabsClientProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<AdminTab>("products");

  // Estado del Editor de Producto
  const [editingProduct, setEditingProduct] =
    React.useState<AdminProductRow | null>(null);
  const [creatingProduct, setCreatingProduct] = React.useState(false);

  const [pName, setPName] = React.useState("");
  const [pSlug, setPSlug] = React.useState("");
  const [pCatId, setPCatId] = React.useState(categories[0]?.id || "");
  const [pShort, setPShort] = React.useState("");
  const [pDesc, setPDesc] = React.useState("");
  const [pImageUrl, setPImageUrl] = React.useState("");
  const [pBannerImage, setPBannerImage] = React.useState("");
  const [uploadingBanner, setUploadingBanner] = React.useState(false);
  const [pDemoVideoUrl, setPDemoVideoUrl] = React.useState("");
  const [pDemoVideoPos, setPDemoVideoPos] = React.useState("below-banner");
  const [pDemoVideoSize, setPDemoVideoSize] = React.useState("medium");
  const [pDemoVideoAlign, setPDemoVideoAlign] = React.useState("center");
  const [uploadingVideo, setUploadingVideo] = React.useState(false);
  const [pDelivery, setPDelivery] = React.useState<"AUTO" | "MANUAL">("AUTO");
  const [pWarrantyDays, setPWarrantyDays] = React.useState(1);
  const [pWarrantyTerms, setPWarrantyTerms] = React.useState("");
  const [pBadge, setPBadge] = React.useState("");
  const [pFeatured, setPFeatured] = React.useState(true);
  const [pActive, setPActive] = React.useState(true);
  const [pOutOfStock, setPOutOfStock] = React.useState(false);
  const [pSteps, setPSteps] = React.useState<string[]>([
    "Recibe tus credenciales en Mi Cuenta > Bóveda.",
  ]);
  const [pVariants, setPVariants] = React.useState<
    {
      id?: string;
      name: string;
      accountType: "PRIVATE" | "SHARED" | "LICENSE_KEY";
      durationDays: number;
      price: number;
      compareAtPrice: number | null;
    }[]
  >([
    {
      name: "1 Mes — Cuenta Privada",
      accountType: "PRIVATE",
      durationDays: 30,
      price: 9.9,
      compareAtPrice: 15,
    },
  ]);
  const [savingProduct, setSavingProduct] = React.useState(false);

  const openNewProduct = () => {
    setEditingProduct(null);
    setCreatingProduct(true);
    setPName("");
    setPSlug("");
    setPCatId(categories[0]?.id || "");
    setPShort("");
    setPDesc("");
    setPImageUrl("/logos/chatgpt-plus.svg");
    setPBannerImage("");
    setPDemoVideoUrl("");
    setPDemoVideoPos("below-banner");
    setPDemoVideoSize("medium");
    setPDemoVideoAlign("center");
    setPDelivery("AUTO");
    setPWarrantyDays(1);
    setPWarrantyTerms("Garantía de reemplazo de 24 horas desde la entrega.");
    setPBadge("");
    setPFeatured(true);
    setPActive(true);
    setPOutOfStock(false);
    setPSteps(["Recibe tus credenciales al instante en tu Bóveda BillCodex."]);
    setPVariants([
      {
        name: "1 Mes — Cuenta Privada",
        accountType: "PRIVATE",
        durationDays: 30,
        price: 9.9,
        compareAtPrice: 15,
      },
    ]);
  };

  const openEditProduct = (prod: AdminProductRow) => {
    setCreatingProduct(false);
    setEditingProduct(prod);
    setPName(prod.name);
    setPSlug(prod.slug);
    setPCatId(prod.categoryId);
    setPShort(prod.shortDescription);
    setPDesc(prod.description);
    setPImageUrl(prod.imageUrl || "");
    setPBannerImage(prod.bannerImage || "");
    setPDemoVideoUrl(prod.demoVideoUrl || "");
    setPDemoVideoPos(prod.demoVideoPosition || "below-banner");
    setPDemoVideoSize(prod.demoVideoSize || "medium");
    setPDemoVideoAlign(prod.demoVideoAlign || "center");
    setPDelivery(prod.deliveryType);
    setPWarrantyDays(prod.warrantyDays);
    setPWarrantyTerms(prod.warrantyTerms || "");
    setPBadge(prod.platformBadge || "");
    setPFeatured(prod.isFeatured);
    setPActive(prod.isActive);
    setPOutOfStock(prod.isOutOfStock);
    setPSteps(prod.activationSteps.length ? prod.activationSteps : [""]);
    setPVariants(
      prod.variants.map((v) => ({
        id: v.id,
        name: v.name,
        accountType: v.accountType,
        durationDays: v.durationDays,
        price: v.price,
        compareAtPrice: v.compareAtPrice,
      }))
    );
  };

  const closeProductModal = () => {
    setEditingProduct(null);
    setCreatingProduct(false);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    const res = await upsertProductAction({
      id: editingProduct?.id,
      name: pName,
      slug: pSlug,
      categoryId: pCatId,
      shortDescription: pShort,
      description: pDesc,
      imageUrl: pImageUrl || null,
      bannerImage: pBannerImage.trim() || null,
      demoVideoUrl: pDemoVideoUrl.trim() || null,
      demoVideoPosition: pDemoVideoPos,
      demoVideoSize: pDemoVideoSize,
      demoVideoAlign: pDemoVideoAlign,
      deliveryType: pDelivery,
      warrantyDays: Number(pWarrantyDays),
      warrantyTerms: pWarrantyTerms || null,
      platformBadge: pBadge || null,
      isFeatured: pFeatured,
      isActive: pActive,
      isOutOfStock: pOutOfStock,
      activationSteps: pSteps,
      variants: pVariants,
    });
    setSavingProduct(false);

    if (!res.ok) {
      toast.error(res.error || "No se pudo guardar el producto");
      return;
    }

    toast.success("Producto guardado en Supabase");
    closeProductModal();
    router.refresh();
  };

  // Estado del Editor de Slide del Carrusel
  const [editingSlide, setEditingSlide] =
    React.useState<AdminHeroSlideRow | null>(null);
  const [creatingSlide, setCreatingSlide] = React.useState(false);

  const [sBadge, setSBadge] = React.useState("🔥 OFERTA FLASH");
  const [sTitle, setSTitle] = React.useState("");
  const [sDesc, setSDesc] = React.useState("");
  const [sPrice, setSPrice] = React.useState("");
  const [sCompare, setSCompare] = React.useState("");
  const [sCtaText, setSCtaText] = React.useState("Comprar ahora");
  const [sCtaHref, setSCtaHref] = React.useState("/catalogo");
  const [sSecText, setSSecText] = React.useState("Ver catálogo");
  const [sSecHref, setSSecHref] = React.useState("/catalogo");
  const [sImageUrl, setSImageUrl] = React.useState("");
  const [sTags, setSTags] = React.useState("Entrega Automática, Garantía 30 días");
  const [sAccent, setSAccent] = React.useState("#739AF9");
  const [sOrder, setSOrder] = React.useState(1);
  const [sActive, setSActive] = React.useState(true);
  const [savingSlide, setSavingSlide] = React.useState(false);

  const openNewSlide = () => {
    setEditingSlide(null);
    setCreatingSlide(true);
    setSBadge("⚡ ENTREGA INMEDIATA");
    setSTitle("");
    setSDesc("");
    setSPrice("Desde $9.90");
    setSCompare("$20.00");
    setSCtaText("Comprar ahora");
    setSCtaHref("/catalogo");
    setSSecText("Ver catálogo");
    setSSecHref("/catalogo");
    setSImageUrl("/logos/chatgpt-plus.svg");
    setSTags("Entrega Automática, Garantía 30 días");
    setSAccent("#739AF9");
    setSOrder(slides.length + 1);
    setSActive(true);
  };

  const openEditSlide = (slide: AdminHeroSlideRow) => {
    setCreatingSlide(false);
    setEditingSlide(slide);
    setSBadge(slide.badge);
    setSTitle(slide.title);
    setSDesc(slide.description);
    setSPrice(slide.priceText || "");
    setSCompare(slide.compareText || "");
    setSCtaText(slide.ctaText);
    setSCtaHref(slide.ctaHref);
    setSSecText(slide.secondaryText || "");
    setSSecHref(slide.secondaryHref || "");
    setSImageUrl(slide.imageUrl || "");
    setSTags(slide.trustTags.join(", "));
    setSAccent(slide.accentColor || "#739AF9");
    setSOrder(slide.sortOrder);
    setSActive(slide.isActive);
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSlide(true);
    const res = await upsertHeroSlideAction({
      id: editingSlide?.id,
      badge: sBadge,
      title: sTitle,
      description: sDesc,
      priceText: sPrice || null,
      compareText: sCompare || null,
      ctaText: sCtaText,
      ctaHref: sCtaHref,
      secondaryText: sSecText || null,
      secondaryHref: sSecHref || null,
      imageUrl: sImageUrl || null,
      trustTags: sTags.split(",").map((t) => t.trim()),
      accentColor: sAccent,
      sortOrder: Number(sOrder),
      isActive: sActive,
    });
    setSavingSlide(false);

    if (!res.ok) {
      toast.error(res.error || "Error al guardar el anuncio");
      return;
    }

    toast.success("Anuncio del carrusel actualizado");
    setEditingSlide(null);
    setCreatingSlide(false);
    router.refresh();
  };

  return (
    <div className="space-y-8">
      {/* Navegación por Pestañas */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
        {[
          { key: "products" as AdminTab, label: `Productos (${products.length})`, icon: Package },
          { key: "carousel" as AdminTab, label: `Carrusel / Banners (${slides.length})`, icon: ImageIcon },
          { key: "coupons" as AdminTab, label: `Cupones (${coupons.length})`, icon: Tag },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "border-transparent bg-gradient-to-r from-[#739AF9] to-[#4B74E6] text-white shadow-[0_0_18px_rgba(115,154,249,0.28)]"
                  : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#739AF9]/50 hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: EDITOR COMPLETO DE PRODUCTOS */}
      {tab === "products" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Gestor de Productos y Logos
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Edita textos, variantes, garantía y diseña el logo con vista
                previa antes de publicarlo.
              </p>
            </div>
            <Button onClick={openNewProduct}>
              <Plus className="h-4 w-4" />
              Nuevo Producto
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <ToolLogo src={prod.imageUrl} alt={prod.name} size="md" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-[var(--text-primary)] truncate">
                        {prod.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[#9DB9FC]">
                        {prod.categoryName} · {prod.variants.length} planes
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <Badge variant={prod.isActive ? "success" : "danger"}>
                      {prod.isActive ? "Activo" : "Oculto"}
                    </Badge>
                    {prod.isOutOfStock && (
                      <Badge variant="danger">Sin stock</Badge>
                    )}
                  </div>
                </div>

                <p className="line-clamp-2 text-xs text-[var(--text-secondary)]">
                  {prod.shortDescription}
                </p>

                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => openEditProduct(prod)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={prod.isOutOfStock ? "outline" : "subtle"}
                    onClick={async () => {
                      await toggleProductStockAction(prod.id, !prod.isOutOfStock);
                      toast.success(
                        !prod.isOutOfStock
                          ? "Marcado como Agotado"
                          : "Marcado como Disponible"
                      );
                      router.refresh();
                    }}
                  >
                    {prod.isOutOfStock ? "Marcar Disponible" : "Marcar Agotado"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="subtle"
                    onClick={async () => {
                      await duplicateProductAction(prod.id);
                      toast.success("Producto duplicado");
                      router.refresh();
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Duplicar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="danger"
                    onClick={async () => {
                      if (!confirm(`¿Eliminar o archivar "${prod.name}"?`))
                        return;
                      const res = await deleteProductAction(prod.id);
                      toast.success(
                        res.message || "Producto eliminado correctamente"
                      );
                      router.refresh();
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CARRUSEL / BANNERS */}
      {tab === "carousel" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Carrusel Promocional Superior
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Administra los anuncios de la Home Page, precios destacados,
                enlaces y logos.
              </p>
            </div>
            <Button onClick={openNewSlide}>
              <Plus className="h-4 w-4" />
              Nuevo Anuncio
            </Button>
          </div>

          <div className="space-y-4">
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <ToolLogo
                    src={slide.imageUrl}
                    alt={slide.title}
                    size="md"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-[#739AF9]">
                        #{slide.sortOrder} · {slide.badge}
                      </span>
                      <Badge variant={slide.isActive ? "success" : "danger"}>
                        {slide.isActive ? "Visible" : "Pausado"}
                      </Badge>
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {slide.priceText || "Sin precio"} · CTA: {slide.ctaText} (
                      {slide.ctaHref})
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="subtle"
                    onClick={async () => {
                      await toggleHeroSlideActiveAction(
                        slide.id,
                        !slide.isActive
                      );
                      router.refresh();
                    }}
                  >
                    {slide.isActive ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Pausar
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Activar
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => openEditSlide(slide)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="danger"
                    onClick={async () => {
                      if (!confirm(`¿Eliminar el anuncio "${slide.title}"?`))
                        return;
                      await deleteHeroSlideAction(slide.id);
                      toast.success("Anuncio eliminado");
                      router.refresh();
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUPONES */}
      {tab === "coupons" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-[#739AF9]" />
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Cupones Activos
              </h2>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--border-subtle)] font-mono text-xs uppercase text-[var(--text-muted)]">
                  <tr>
                    <th className="px-5 py-3">Código</th>
                    <th className="px-5 py-3">Descuento</th>
                    <th className="px-5 py-3">Usos</th>
                    <th className="px-5 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {coupons.map((c) => (
                    <tr key={c.id}>
                      <td className="px-5 py-3 font-mono text-xs font-semibold text-[var(--text-primary)]">
                        {c.code}
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {c.discountType === "PERCENTAGE"
                          ? `${c.value}%`
                          : `S/ ${c.value.toFixed(2)}`}
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {c.usedCount}
                        {c.maxUses ? ` / ${c.maxUses}` : ""}
                      </td>
                      <td className="px-5 py-3">
                        <Badge variant={c.isActive ? "success" : "danger"}>
                          {c.isActive ? "Activo" : "Inactivo"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                  {coupons.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-5 py-6 text-center text-xs text-[var(--text-muted)]"
                      >
                        No hay cupones creados todavía.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-[#739AF9]" />
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                Crear Cupón Promocional
              </h2>
            </div>
            <form
              action={createCouponAction}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 space-y-4"
            >
              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)]">
                  Código
                </label>
                <input
                  name="code"
                  required
                  placeholder="VIP20"
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm uppercase text-[var(--text-primary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Tipo
                  </label>
                  <select
                    name="discountType"
                    className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)] focus:outline-none"
                  >
                    <option value="PERCENTAGE">Porcentaje (%)</option>
                    <option value="FIXED">Monto Fijo ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Valor
                  </label>
                  <input
                    name="value"
                    type="number"
                    step="0.01"
                    required
                    placeholder="20"
                    className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)]">
                  Límite de usos (opcional)
                </label>
                <input
                  name="maxUses"
                  type="number"
                  placeholder="100"
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm text-[var(--text-primary)] focus:outline-none"
                />
              </div>

              <Button type="submit" variant="outline" className="w-full">
                Guardar Cupón
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITOR COMPLETO DE PRODUCTO */}
      {(creatingProduct || editingProduct) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {editingProduct
                  ? `Editar: ${editingProduct.name}`
                  : "Crear Nuevo Producto"}
              </h2>
              <button
                type="button"
                onClick={closeProductModal}
                className="rounded-full p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-6 space-y-6">
              {/* Editor Visual de Logo */}
              <ProductIconEditor
                value={pImageUrl}
                onChange={setPImageUrl}
                label="Editor Visual de Logo de Herramienta"
              />

              {/* Imagen del Anuncio / Banner del Producto (16:9) */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#739AF9]">
                      Imagen del Anuncio / Banner (16:9)
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Se muestra como visor principal en /producto/[slug]. Si queda vacío, se genera una tarjeta promocional automática con el logo.
                    </p>
                  </div>
                  {pBannerImage && (
                    <button
                      type="button"
                      onClick={() => setPBannerImage("")}
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                    >
                      Quitar banner
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-5 aspect-video w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0A0E17] flex items-center justify-center">
                    {pBannerImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={pBannerImage}
                        alt="Vista previa banner"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-muted)] px-3 text-center">
                        Sin banner (se usará tarjeta promo automática)
                      </span>
                    )}
                  </div>
                  <div className="sm:col-span-7 space-y-2.5">
                    <input
                      value={pBannerImage}
                      onChange={(e) => setPBannerImage(e.target.value)}
                      placeholder="/banners/ejemplo.webp o URL de Supabase"
                      className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--text-primary)]"
                    />
                    <label className="inline-flex items-center gap-2 rounded-xl border border-[#739AF9]/40 bg-[#739AF9]/10 px-3.5 py-2 text-xs font-medium text-[#93B4FC] hover:bg-[#739AF9]/20 cursor-pointer">
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setUploadingBanner(true);
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await uploadPublicProductAssetAction(fd);
                          setUploadingBanner(false);
                          if (res.ok && res.url) {
                            setPBannerImage(res.url);
                            toast.success("Banner subido a Supabase Storage");
                          } else {
                            toast.error(res.error || "Error al subir banner");
                          }
                        }}
                      />
                      {uploadingBanner ? "Subiendo banner..." : "Subir Banner a Supabase (products)"}
                    </label>
                  </div>
                </div>
              </div>

              {/* Video de Demostración (Opcional) */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#739AF9]">
                      Video de Demostración (Opcional)
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Sube un video MP4/WebM o pega un enlace de YouTube/Vimeo y personaliza su ubicación, tamaño y alineación.
                    </p>
                  </div>
                  {pDemoVideoUrl && (
                    <button
                      type="button"
                      onClick={() => setPDemoVideoUrl("")}
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                    >
                      Quitar video
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-center">
                  <input
                    value={pDemoVideoUrl}
                    onChange={(e) => setPDemoVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=... o URL MP4 de Supabase"
                    className="sm:col-span-8 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--text-primary)]"
                  />
                  <label className="sm:col-span-4 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#739AF9]/40 bg-[#739AF9]/10 px-3 text-xs font-medium text-[#93B4FC] hover:bg-[#739AF9]/20 cursor-pointer">
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingVideo(true);
                        const fd = new FormData();
                        fd.append("file", file);
                        const res = await uploadPublicProductAssetAction(fd);
                        setUploadingVideo(false);
                        if (res.ok && res.url) {
                          setPDemoVideoUrl(res.url);
                          toast.success("Video subido a Supabase Storage");
                        } else {
                          toast.error(res.error || "Error al subir video");
                        }
                      }}
                    />
                    {uploadingVideo ? "Subiendo video..." : "Subir Video (MP4/WebM)"}
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block font-mono text-[11px] text-[var(--text-secondary)]">
                      Lugar en la página
                    </label>
                    <select
                      value={pDemoVideoPos}
                      onChange={(e) => setPDemoVideoPos(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="above-banner">Arriba del banner</option>
                      <option value="below-banner">Debajo del banner</option>
                      <option value="below-tabs">Debajo de la información</option>
                      <option value="inside-tab">En pestaña &quot;Video Demo&quot;</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-[var(--text-secondary)]">
                      Tamaño / Formato
                    </label>
                    <select
                      value={pDemoVideoSize}
                      onChange={(e) => setPDemoVideoSize(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="compact">Compacto (50% ancho)</option>
                      <option value="medium">Mediano (75% ancho)</option>
                      <option value="full">Ancho completo (100%)</option>
                      <option value="vertical">Vertical 9:16 (Reels/TikTok)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-[var(--text-secondary)]">
                      Alineación
                    </label>
                    <select
                      value={pDemoVideoAlign}
                      onChange={(e) => setPDemoVideoAlign(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="left">Izquierda</option>
                      <option value="center">Centrado</option>
                      <option value="right">Derecha</option>
                    </select>
                  </div>
                </div>

                {pDemoVideoUrl && (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[#070B13] p-3">
                    <p className="mb-2 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Vista previa ({pDemoVideoPos} · {pDemoVideoSize} · {pDemoVideoAlign})
                    </p>
                    <div
                      className={`flex ${
                        pDemoVideoAlign === "left"
                          ? "justify-start"
                          : pDemoVideoAlign === "right"
                            ? "justify-end"
                            : "justify-center"
                      }`}
                    >
                      <div
                        className={
                          pDemoVideoSize === "vertical"
                            ? "w-40 aspect-[9/16]"
                            : pDemoVideoSize === "compact"
                              ? "w-1/2 aspect-video"
                              : pDemoVideoSize === "medium"
                                ? "w-3/4 aspect-video"
                                : "w-full aspect-video"
                        }
                      >
                        {pDemoVideoUrl.includes("youtube.com") ||
                        pDemoVideoUrl.includes("youtu.be") ||
                        pDemoVideoUrl.includes("vimeo.com") ? (
                          <div className="flex h-full w-full items-center justify-center rounded-lg border border-[#739AF9]/30 bg-black/60 font-mono text-xs text-[#93B4FC] px-2 text-center">
                            Video embebido listo ({pDemoVideoSize})
                          </div>
                        ) : (
                          <video
                            src={pDemoVideoUrl}
                            controls
                            className="h-full w-full rounded-lg object-cover bg-black"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Nombre
                  </label>
                  <input
                    required
                    value={pName}
                    onChange={(e) => {
                      setPName(e.target.value);
                      if (!editingProduct) {
                        setPSlug(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-|-$/g, "")
                        );
                      }
                    }}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Slug URL
                  </label>
                  <input
                    required
                    value={pSlug}
                    onChange={(e) => setPSlug(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Categoría
                  </label>
                  <select
                    value={pCatId}
                    onChange={(e) => setPCatId(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Descripción Corta (máx 280 chars)
                  </label>
                  <textarea
                    required
                    rows={2}
                    maxLength={280}
                    value={pShort}
                    onChange={(e) => setPShort(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-sm text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Descripción Completa Detallada
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              {/* Video de Demostración (Opcional) */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#739AF9]">
                      Video de Demostración (Opcional)
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Sube un video MP4/WebM o pega un enlace de YouTube/Vimeo y personaliza su ubicación, tamaño y alineación.
                    </p>
                  </div>
                  {pDemoVideoUrl && (
                    <button
                      type="button"
                      onClick={() => setPDemoVideoUrl("")}
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                    >
                      Quitar video
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-center">
                  <input
                    value={pDemoVideoUrl}
                    onChange={(e) => setPDemoVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=... o URL MP4 de Supabase"
                    className="sm:col-span-8 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--text-primary)]"
                  />
                  <label className="sm:col-span-4 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#739AF9]/40 bg-[#739AF9]/10 px-3 text-xs font-medium text-[#93B4FC] hover:bg-[#739AF9]/20 cursor-pointer">
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingVideo(true);
                        const fd = new FormData();
                        fd.append("file", file);
                        const res = await uploadPublicProductAssetAction(fd);
                        setUploadingVideo(false);
                        if (res.ok && res.url) {
                          setPDemoVideoUrl(res.url);
                          toast.success("Video subido a Supabase Storage");
                        } else {
                          toast.error(res.error || "Error al subir video");
                        }
                      }}
                    />
                    {uploadingVideo ? "Subiendo video..." : "Subir Video (MP4/WebM)"}
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block font-mono text-[11px] text-[var(--text-secondary)]">
                      Lugar en la página
                    </label>
                    <select
                      value={pDemoVideoPos}
                      onChange={(e) => setPDemoVideoPos(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="above-banner">Arriba del banner</option>
                      <option value="below-banner">Debajo del banner</option>
                      <option value="below-tabs">Debajo de la información</option>
                      <option value="inside-tab">En pestaña &quot;Video Demo&quot;</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-[var(--text-secondary)]">
                      Tamaño / Formato
                    </label>
                    <select
                      value={pDemoVideoSize}
                      onChange={(e) => setPDemoVideoSize(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="compact">Compacto (50% ancho)</option>
                      <option value="medium">Mediano (75% ancho)</option>
                      <option value="full">Ancho completo (100%)</option>
                      <option value="vertical">Vertical 9:16 (Reels/TikTok)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-[var(--text-secondary)]">
                      Alineación
                    </label>
                    <select
                      value={pDemoVideoAlign}
                      onChange={(e) => setPDemoVideoAlign(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="left">Izquierda</option>
                      <option value="center">Centrado</option>
                      <option value="right">Derecha</option>
                    </select>
                  </div>
                </div>

                {pDemoVideoUrl && (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[#070B13] p-3">
                    <p className="mb-2 font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Vista previa ({pDemoVideoPos} · {pDemoVideoSize} · {pDemoVideoAlign})
                    </p>
                    <div
                      className={`flex ${
                        pDemoVideoAlign === "left"
                          ? "justify-start"
                          : pDemoVideoAlign === "right"
                            ? "justify-end"
                            : "justify-center"
                      }`}
                    >
                      <div
                        className={
                          pDemoVideoSize === "vertical"
                            ? "w-40 aspect-[9/16]"
                            : pDemoVideoSize === "compact"
                              ? "w-1/2 aspect-video"
                              : pDemoVideoSize === "medium"
                                ? "w-3/4 aspect-video"
                                : "w-full aspect-video"
                        }
                      >
                        {pDemoVideoUrl.includes("youtube.com") ||
                        pDemoVideoUrl.includes("youtu.be") ||
                        pDemoVideoUrl.includes("vimeo.com") ? (
                          <div className="flex h-full w-full items-center justify-center rounded-lg border border-[#739AF9]/30 bg-black/60 font-mono text-xs text-[#93B4FC] px-2 text-center">
                            Video embebido listo ({pDemoVideoSize})
                          </div>
                        ) : (
                          <video
                            src={pDemoVideoUrl}
                            controls
                            className="h-full w-full rounded-lg object-cover bg-black"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Tipo de Entrega
                  </label>
                  <select
                    value={pDelivery}
                    onChange={(e) =>
                      setPDelivery(e.target.value as "AUTO" | "MANUAL")
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
                  >
                    <option value="AUTO">AUTO (Instantánea)</option>
                    <option value="MANUAL">MANUAL (Asistida)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Garantía (24h a 7 días)
                  </label>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {[
                      { label: "24 horas", days: 1 },
                      { label: "3 días", days: 3 },
                      { label: "7 días (1 sem.)", days: 7 },
                    ].map((preset) => (
                      <button
                        key={preset.days}
                        type="button"
                        onClick={() => setPWarrantyDays(preset.days)}
                        className={`rounded-lg border px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                          pWarrantyDays === preset.days
                            ? "border-[#739AF9] bg-[#739AF9]/20 text-white"
                            : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min={0}
                    value={pWarrantyDays}
                    onChange={(e) => setPWarrantyDays(Number(e.target.value))}
                    placeholder="Días personalizado"
                    className="mt-1.5 h-9 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-xs text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Badge / Plataforma
                  </label>
                  <input
                    value={pBadge}
                    onChange={(e) => setPBadge(e.target.value)}
                    placeholder="ej. OpenAI, 4K UHD"
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)]">
                  Términos de Garantía
                </label>
                <input
                  value={pWarrantyTerms}
                  onChange={(e) => setPWarrantyTerms(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
                />
              </div>

              {/* Variantes / Planes Dinámicos */}
              <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-[var(--text-primary)]">
                    Variantes / Planes ({pVariants.length})
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setPVariants((prev) => [
                        ...prev,
                        {
                          name: "1 Mes — Plan Estándar",
                          accountType: "PRIVATE",
                          durationDays: 30,
                          price: 9.9,
                          compareAtPrice: null,
                        },
                      ])
                    }
                  >
                    <Plus className="h-3.5 w-3.5" /> Agregar Plan
                  </Button>
                </div>

                {pVariants.map((v, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-1 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3 sm:grid-cols-12 sm:items-center"
                  >
                    <input
                      required
                      value={v.name}
                      onChange={(e) =>
                        setPVariants((prev) =>
                          prev.map((item, idx) =>
                            idx === i ? { ...item, name: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Nombre del plan"
                      className="h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 text-xs sm:col-span-4"
                    />
                    <select
                      value={v.accountType}
                      onChange={(e) =>
                        setPVariants((prev) =>
                          prev.map((item, idx) =>
                            idx === i
                              ? {
                                  ...item,
                                  accountType: e.target.value as
                                    | "PRIVATE"
                                    | "SHARED"
                                    | "LICENSE_KEY",
                                }
                              : item
                          )
                        )
                      }
                      className="h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 text-xs sm:col-span-2"
                    >
                      <option value="PRIVATE">Privada</option>
                      <option value="SHARED">Compartida</option>
                      <option value="LICENSE_KEY">Licencia</option>
                    </select>
                    <input
                      type="number"
                      required
                      value={v.durationDays}
                      onChange={(e) =>
                        setPVariants((prev) =>
                          prev.map((item, idx) =>
                            idx === i
                              ? { ...item, durationDays: Number(e.target.value) }
                              : item
                          )
                        )
                      }
                      placeholder="Días"
                      className="h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 font-mono text-xs sm:col-span-2"
                    />
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={v.price}
                      onChange={(e) =>
                        setPVariants((prev) =>
                          prev.map((item, idx) =>
                            idx === i
                              ? { ...item, price: Number(e.target.value) }
                              : item
                          )
                        )
                      }
                      placeholder="Precio $"
                      className="h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 font-mono text-xs sm:col-span-2"
                    />
                    <div className="flex items-center gap-1 sm:col-span-2">
                      <input
                        type="number"
                        step="0.01"
                        value={v.compareAtPrice ?? ""}
                        onChange={(e) =>
                          setPVariants((prev) =>
                            prev.map((item, idx) =>
                              idx === i
                                ? {
                                    ...item,
                                    compareAtPrice: e.target.value
                                      ? Number(e.target.value)
                                      : null,
                                  }
                                : item
                            )
                          )
                        }
                        placeholder="Antes $"
                        className="h-9 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 font-mono text-xs"
                      />
                      {pVariants.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setPVariants((prev) =>
                              prev.filter((_, idx) => idx !== i)
                            )
                          }
                          className="p-1.5 text-red-400 hover:text-red-300 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pasos de Activación */}
              <div className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-[var(--text-primary)]">
                    Pasos de Activación
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setPSteps((prev) => [...prev, ""])}
                  >
                    <Plus className="h-3.5 w-3.5" /> Paso
                  </Button>
                </div>
                {pSteps.map((st, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      value={st}
                      onChange={(e) =>
                        setPSteps((prev) =>
                          prev.map((s, i) => (i === idx ? e.target.value : s))
                        )
                      }
                      placeholder={`Paso ${idx + 1}`}
                      className="h-9 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPSteps((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-red-400 px-2 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pFeatured}
                    onChange={(e) => setPFeatured(e.target.checked)}
                    className="accent-[#739AF9]"
                  />
                  Destacado en Home
                </label>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pActive}
                    onChange={(e) => setPActive(e.target.checked)}
                    className="accent-[#739AF9]"
                  />
                  Producto Activo / Visible
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-rose-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pOutOfStock}
                    onChange={(e) => setPOutOfStock(e.target.checked)}
                    className="accent-rose-500"
                  />
                  Fuera de stock (Agotado)
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeProductModal}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={savingProduct}>
                  {savingProduct ? "Guardando..." : "Guardar Producto"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITOR DE SLIDE DEL CARRUSEL */}
      {(creatingSlide || editingSlide) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {editingSlide
                  ? "Editar Anuncio del Carrusel"
                  : "Nuevo Anuncio Promocional"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditingSlide(null);
                  setCreatingSlide(false);
                }}
                className="rounded-full p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="mt-6 space-y-5">
              <ProductIconEditor
                value={sImageUrl}
                onChange={setSImageUrl}
                label="Logo / Imagen Protagonista del Slide"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Badge Superior
                  </label>
                  <input
                    required
                    value={sBadge}
                    onChange={(e) => setSBadge(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Orden + Color Glow
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="number"
                      value={sOrder}
                      onChange={(e) => setSOrder(Number(e.target.value))}
                      className="h-10 w-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm"
                    />
                    <input
                      type="color"
                      value={sAccent}
                      onChange={(e) => setSAccent(e.target.value)}
                      className="h-10 w-14 cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-transparent p-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)]">
                  Título Principal del Anuncio
                </label>
                <input
                  required
                  value={sTitle}
                  onChange={(e) => setSTitle(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)]">
                  Descripción Corta Persuasiva
                </label>
                <textarea
                  required
                  rows={2}
                  value={sDesc}
                  onChange={(e) => setSDesc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Precio Destacado
                  </label>
                  <input
                    value={sPrice}
                    onChange={(e) => setSPrice(e.target.value)}
                    placeholder="Desde $6.90"
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Precio Tachado
                  </label>
                  <input
                    value={sCompare}
                    onChange={(e) => setSCompare(e.target.value)}
                    placeholder="$20.00"
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Texto Botón Principal
                  </label>
                  <input
                    required
                    value={sCtaText}
                    onChange={(e) => setSCtaText(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[var(--text-secondary)]">
                    Enlace Botón Principal
                  </label>
                  <input
                    required
                    value={sCtaHref}
                    onChange={(e) => setSCtaHref(e.target.value)}
                    placeholder="/producto/chatgpt-plus"
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[var(--text-secondary)]">
                  Etiquetas de Confianza (separadas por coma)
                </label>
                <input
                  value={sTags}
                  onChange={(e) => setSTags(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={sActive}
                  onChange={(e) => setSActive(e.target.checked)}
                  className="accent-[#739AF9]"
                />
                Slide Activo en la Home
              </label>

              <div className="flex justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingSlide(null);
                    setCreatingSlide(false);
                  }}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={savingSlide}>
                  {savingSlide ? "Guardando..." : "Guardar Anuncio"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
