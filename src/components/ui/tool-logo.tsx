"use client";

import * as React from "react";
import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolLogoProps {
  src?: string | null;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-10 w-10 p-1 rounded-xl",
  md: "h-14 w-14 p-1.5 rounded-2xl",
  lg: "h-18 w-18 p-1.5 rounded-2xl",
  xl: "h-36 w-36 p-3 rounded-3xl",
};

export function ToolLogo({ src, alt, size = "md", className }: ToolLogoProps) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden border border-[var(--border-strong)] bg-gradient-to-br from-[#141C30] to-[#0B101D] shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
        SIZE_MAP[size],
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#739AF9]/[0.06]" />
      {src && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="relative z-10 h-full w-full object-contain select-none"
        />
      ) : (
        <Layers className="relative z-10 h-1/2 w-1/2 text-[#739AF9]" />
      )}
    </div>
  );
}
