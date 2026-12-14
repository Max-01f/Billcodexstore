import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]",
        brand:
          "border-[#739AF9]/35 bg-[#739AF9]/15 text-[#9DB9FC]",
        contrast:
          "border-transparent bg-[#739AF9] text-[#05070D] font-semibold",
        success:
          "border-emerald-500/30 bg-emerald-500/12 text-emerald-400",
        danger:
          "border-red-500/30 bg-red-500/12 text-red-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
