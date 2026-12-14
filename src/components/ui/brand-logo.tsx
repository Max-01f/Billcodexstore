import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function BrandLogo({
  className,
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 group select-none",
        className
      )}
      aria-label="BillCodex Inicio"
    >
      <div className="relative flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <Image
          src="/brand/billcodex-logo.png"
          alt="BillCodex Logo"
          width={36}
          height={36}
          priority
          className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(115,154,249,0.3)]"
        />
      </div>
      {showWordmark && (
        <span className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
          Bill<span className="text-[#739AF9]">Codex</span>
        </span>
      )}
    </Link>
  );
}
