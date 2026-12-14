"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, EyeOff, Copy, Check, RefreshCw, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToolLogo } from "@/components/ui/tool-logo";
import { toast } from "sonner";

interface VaultCredentialCardProps {
  productName: string;
  variantName: string;
  productSlug: string;
  imageUrl?: string | null;
  orderNumber: string;
  expiresAt: string | null;
  credentials: string[];
  manualNote: string | null;
}

export function VaultCredentialCard({
  productName,
  variantName,
  productSlug,
  imageUrl,
  orderNumber,
  expiresAt,
  credentials,
  manualNote,
}: VaultCredentialCardProps) {
  const [revealed, setRevealed] = React.useState(false);
  const [copiedIdx, setCopiedIdx] = React.useState<number | null>(null);

  const daysRemaining = expiresAt
    ? Math.max(
        0,
        Math.ceil(
          (new Date(expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
        )
      )
    : null;

  const handleCopy = async (text: string, idx: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    toast.success("Credencial copiada al portapapeles");
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ToolLogo src={imageUrl} alt={productName} size="sm" />
          <div>
            <div className="flex items-center gap-2">
              <KeyRound className="h-3.5 w-3.5 text-[#739AF9]" />
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {productName}
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {variantName} · Pedido{" "}
              <span className="font-mono">{orderNumber}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {daysRemaining !== null && (
            <Badge variant={daysRemaining > 5 ? "success" : "danger"}>
              {daysRemaining} días restantes
            </Badge>
          )}
          <Button variant="outline" size="sm" asChild>
            <Link href={`/producto/${productSlug}`}>
              <RefreshCw className="h-3 w-3" />
              Renovar ahora
            </Link>
          </Button>
        </div>
      </div>

      {/* Credenciales encriptadas -> desencriptadas en servidor */}
      <div className="space-y-2">
        {credentials.length > 0 ? (
          credentials.map((cred, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5"
            >
              <code className="font-mono text-xs text-[var(--text-primary)] break-all">
                {revealed ? cred : "••••••••••••••••••••••••••••••••••••"}
              </code>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setRevealed((p) => !p)}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label={revealed ? "Ocultar" : "Mostrar"}
                >
                  {revealed ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(cred, idx)}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Copiar credencial"
                >
                  {copiedIdx === idx ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))
        ) : manualNote ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)]">
            {manualNote}
          </div>
        ) : (
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Acceso procesado por soporte asistido.
          </p>
        )}
      </div>
    </div>
  );
}
