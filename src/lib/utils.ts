import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatShortDate(date: Date | string) {
  return new Intl.DateTimeFormat("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function generateOrderNumber() {
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `BC-${year}-${random}`;
}

export function generateTicketNumber() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `TKT-${random}`;
}

export function formatWarranty(days: number): string {
  if (days <= 0) return "Verificación al entregar";
  if (days === 1) return "Garantía 24 horas";
  if (days === 7) return "Garantía 7 días (1 semana)";
  return `Garantía ${days} días`;
}
