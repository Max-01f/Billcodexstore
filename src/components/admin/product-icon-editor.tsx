"use client";

import * as React from "react";
import {
  Upload,
  Link2,
  Grid,
  Sparkles,
  RotateCcw,
  Check,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadPublicProductAssetAction } from "@/actions/admin-actions";
import { toast } from "sonner";

const QUICK_GALLERY = [
  { label: "ChatGPT", url: "/logos/chatgpt-plus.svg" },
  { label: "Gemini AI", url: "/images/products/gemini.png" },
  { label: "ElevenReader", url: "/images/products/elevenreader.png" },
  { label: "Audio Capture", url: "/images/products/audio-capture.png" },
  { label: "Grok + Cursor", url: "/images/products/grok-cursor.png" },
  { label: "Muse AI", url: "/images/products/muse-ai.png" },
  { label: "Gamma Pro", url: "/images/products/gamma.png" },
  { label: "Netflix", url: "/images/products/netflix.png" },
  { label: "Spotify", url: "/images/products/spotify.png" },
  { label: "YouTube", url: "/images/products/youtube.png" },
  { label: "Prime Video", url: "/images/products/prime-video.png" },
  { label: "Crunchyroll", url: "/images/products/crunchyroll.png" },
  { label: "Canva", url: "/images/products/canva.png" },
  { label: "CapCut", url: "/images/products/capcut.png" },
  { label: "Adobe CC", url: "/images/products/adobe.png" },
  { label: "Figma", url: "/images/products/figma.png" },
  { label: "Picsart", url: "/images/products/picsart.png" },
  { label: "Coursera", url: "/images/products/coursera.png" },
  { label: "Duolingo", url: "/images/products/duolingo.png" },
  { label: "NordVPN", url: "/images/products/nordvpn.png" },
  { label: "BillCodex", url: "/brand/billcodex-logo.png" },
];

type BgMode = "transparent" | "dark" | "gradient" | "custom";
type ShapeMode = "square" | "rounded" | "circle";
type FitMode = "contain" | "cover";

interface ProductIconEditorProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export function ProductIconEditor({
  value,
  onChange,
  label = "Editor Visual de Logo / Icono",
}: ProductIconEditorProps) {
  const [sourceUrl, setSourceUrl] = React.useState(value || "/logos/chatgpt-plus.svg");
  const [urlInput, setUrlInput] = React.useState(value || "");
  const [zoom, setZoom] = React.useState(1);
  const [posX, setPosX] = React.useState(0);
  const [posY, setPosY] = React.useState(0);
  const [padding, setPadding] = React.useState(16);
  const [fit, setFit] = React.useState<FitMode>("contain");
  const [bgMode, setBgMode] = React.useState<BgMode>("dark");
  const [customBg, setCustomBg] = React.useState("#11192E");
  const [shape, setShape] = React.useState<ShapeMode>("rounded");
  const [uploading, setUploading] = React.useState(false);

  React.useEffect(() => {
    if (value) {
      setSourceUrl(value);
      setUrlInput(value);
    }
  }, [value]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSourceUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setZoom(1);
    setPosX(0);
    setPosY(0);
    setPadding(16);
    setFit("contain");
    setBgMode("dark");
    setShape("rounded");
  };

  const handleRenderAndUpload = async () => {
    if (!sourceUrl) {
      toast.error("Selecciona o carga una imagen primero.");
      return;
    }

    setUploading(true);
    try {
      const size = 512;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas no disponible");

      // Clip por forma
      const radius =
        shape === "circle" ? size / 2 : shape === "rounded" ? 96 : 0;
      ctx.beginPath();
      if (radius > 0) {
        ctx.roundRect(0, 0, size, size, radius);
      } else {
        ctx.rect(0, 0, size, size);
      }
      ctx.clip();

      // Fondo
      if (bgMode === "dark") {
        ctx.fillStyle = "#0B101D";
        ctx.fillRect(0, 0, size, size);
      } else if (bgMode === "gradient") {
        const grad = ctx.createLinearGradient(0, 0, size, size);
        grad.addColorStop(0, "#1E2E5C");
        grad.addColorStop(0.55, "#0D1528");
        grad.addColorStop(1, "#739AF9");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
      } else if (bgMode === "custom") {
        ctx.fillStyle = customBg;
        ctx.fillRect(0, 0, size, size);
      }

      // Cargar imagen
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () =>
          reject(new Error("No se pudo cargar la imagen (revisa CORS o URL)."));
        img.src = sourceUrl;
      });

      const padPx = (padding / 100) * (size * 0.45);
      const avail = size - padPx * 2;
      const imgRatio = img.width / img.height || 1;

      let drawW = avail;
      let drawH = avail;
      if (fit === "contain") {
        if (imgRatio > 1) {
          drawW = avail;
          drawH = avail / imgRatio;
        } else {
          drawH = avail;
          drawW = avail * imgRatio;
        }
      } else {
        if (imgRatio > 1) {
          drawH = avail;
          drawW = avail * imgRatio;
        } else {
          drawW = avail;
          drawH = avail / imgRatio;
        }
      }

      drawW *= zoom;
      drawH *= zoom;

      const offsetX = (size - drawW) / 2 + (posX / 100) * (size * 0.35);
      const offsetY = (size - drawH) / 2 + (posY / 100) * (size * 0.35);

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/webp", 0.92)
      );
      if (!blob) throw new Error("No se pudo generar la imagen WebP.");

      const fd = new FormData();
      fd.append(
        "file",
        new File([blob], `tool-logo-${Date.now()}.webp`, {
          type: "image/webp",
        })
      );

      const res = await uploadPublicProductAssetAction(fd);
      if (!res.ok || !res.url) {
        throw new Error(res.error || "Error al subir a Supabase Storage");
      }

      onChange(res.url);
      setSourceUrl(res.url);
      setUrlInput(res.url);
      toast.success("Logo optimizado (512×512 WebP) y subido a Supabase `products`");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al procesar el logo"
      );
    } finally {
      setUploading(false);
    }
  };

  const previewRadius =
    shape === "circle"
      ? "rounded-full"
      : shape === "rounded"
        ? "rounded-3xl"
        : "rounded-none";

  const previewBgStyle: React.CSSProperties =
    bgMode === "transparent"
      ? {
          backgroundImage:
            "radial-gradient(#334155 1px, transparent 1px)",
          backgroundSize: "10px 10px",
          backgroundColor: "#060913",
        }
      : bgMode === "dark"
        ? { backgroundColor: "#0B101D" }
        : bgMode === "gradient"
          ? {
              background:
                "linear-gradient(135deg, #1E2E5C 0%, #0D1528 55%, #739AF9 100%)",
            }
          : { backgroundColor: customBg };

  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#739AF9]" />
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
            {label}
          </h3>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reiniciar
        </button>
      </div>

      {/* 3 formas de cargar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#739AF9]/50 bg-[var(--surface)] px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[#739AF9]">
          <Upload className="h-3.5 w-3.5 text-[#739AF9]" />
          <span>Subir desde PC (PNG/SVG/WebP)</span>
          <input
            type="file"
            accept="image/*,.svg"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>

        <div className="flex gap-1.5">
          <div className="relative flex-1">
            <Link2 className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Pegar URL de imagen..."
              className="h-9 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] pl-8 pr-2.5 text-xs text-[var(--text-primary)] focus:outline-none"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              if (urlInput.trim()) {
                setSourceUrl(urlInput.trim());
                onChange(urlInput.trim());
              }
            }}
          >
            Usar
          </Button>
        </div>
      </div>

      {/* Galería Rápida */}
      <div>
        <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
          <Grid className="h-3 w-3" /> Galería rápida de herramientas:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_GALLERY.map((item) => (
            <button
              key={item.url}
              type="button"
              onClick={() => {
                setSourceUrl(item.url);
                setUrlInput(item.url);
                onChange(item.url);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition-colors cursor-pointer ${
                sourceUrl === item.url
                  ? "border-[#739AF9] bg-[#739AF9]/15 text-white"
                  : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#739AF9]/50"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.label}
                className="h-3.5 w-3.5 object-contain"
              />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vista previa + Controles en vivo */}
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        {/* Vista previa exacta */}
        <div className="flex flex-col items-center gap-2 md:col-span-5">
          <div
            style={previewBgStyle}
            className={`relative flex h-40 w-40 items-center justify-center overflow-hidden border border-[#739AF9]/40 shadow-xl ${previewRadius}`}
          >
            {sourceUrl && (
              <div
                style={{
                  padding: `${padding * 0.4}px`,
                }}
                className="flex h-full w-full items-center justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sourceUrl}
                  alt="Vista previa"
                  style={{
                    transform: `translate(${posX * 0.5}px, ${posY * 0.5}px) scale(${zoom})`,
                  }}
                  className={`h-full w-full transition-transform duration-75 ${
                    fit === "contain" ? "object-contain" : "object-cover"
                  }`}
                />
              </div>
            )}
          </div>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            Vista previa 1:1 (512×512 px)
          </span>
        </div>

        {/* Sliders & Opciones */}
        <div className="space-y-3 md:col-span-7">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                <span>Zoom</span>
                <span>{zoom.toFixed(2)}x</span>
              </span>
              <input
                type="range"
                min={0.4}
                max={2.2}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[#739AF9]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                <span>Padding</span>
                <span>{padding}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={48}
                step={2}
                value={padding}
                onChange={(e) => setPadding(Number(e.target.value))}
                className="w-full accent-[#739AF9]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                <span>Posición X</span>
                <span>{posX}</span>
              </span>
              <input
                type="range"
                min={-100}
                max={100}
                step={5}
                value={posX}
                onChange={(e) => setPosX(Number(e.target.value))}
                className="w-full accent-[#739AF9]"
              />
            </label>

            <label className="space-y-1">
              <span className="flex justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                <span>Posición Y</span>
                <span>{posY}</span>
              </span>
              <input
                type="range"
                min={-100}
                max={100}
                step={5}
                value={posY}
                onChange={(e) => setPosY(Number(e.target.value))}
                className="w-full accent-[#739AF9]"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-mono text-[var(--text-muted)]">Ajuste:</span>
            {(["contain", "cover"] as FitMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFit(m)}
                className={`rounded-md border px-2 py-0.5 font-mono cursor-pointer ${
                  fit === m
                    ? "border-[#739AF9] bg-[#739AF9]/20 text-white"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                {m === "contain" ? "Contener" : "Rellenar"}
              </button>
            ))}

            <span className="ml-2 font-mono text-[var(--text-muted)]">
              Forma:
            </span>
            {(
              [
                { k: "square", l: "Cuadrado" },
                { k: "rounded", l: "Redondeado" },
                { k: "circle", l: "Circular" },
              ] as { k: ShapeMode; l: string }[]
            ).map((s) => (
              <button
                key={s.k}
                type="button"
                onClick={() => setShape(s.k)}
                className={`rounded-md border px-2 py-0.5 font-mono cursor-pointer ${
                  shape === s.k
                    ? "border-[#739AF9] bg-[#739AF9]/20 text-white"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                {s.l}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-mono text-[var(--text-muted)]">Fondo:</span>
            {(
              [
                { k: "transparent", l: "Transparente" },
                { k: "dark", l: "Oscuro" },
                { k: "gradient", l: "BillCodex Glow" },
                { k: "custom", l: "Color" },
              ] as { k: BgMode; l: string }[]
            ).map((b) => (
              <button
                key={b.k}
                type="button"
                onClick={() => setBgMode(b.k)}
                className={`rounded-md border px-2 py-0.5 font-mono cursor-pointer ${
                  bgMode === b.k
                    ? "border-[#739AF9] bg-[#739AF9]/20 text-white"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                {b.l}
              </button>
            ))}
            {bgMode === "custom" && (
              <input
                type="color"
                value={customBg}
                onChange={(e) => setCustomBg(e.target.value)}
                className="h-6 w-8 cursor-pointer rounded border border-[var(--border-subtle)] bg-transparent"
              />
            )}
          </div>

          <Button
            type="button"
            size="sm"
            onClick={handleRenderAndUpload}
            disabled={uploading}
            className="w-full"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Renderizando y subiendo a Supabase...
              </>
            ) : (
              <>
                <Check className="h-3.5 w-3.5" />
                Guardar Logo en Supabase Storage (`products`)
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
