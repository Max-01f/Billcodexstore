export type SupportedCurrency = "PEN" | "USD";

// Precios base en PEN (S/). Conversión automática: USD = PEN / 3.75
export const CURRENCY_CONFIG: Record<
  SupportedCurrency,
  { symbol: string; rateFromPen: number; locale: string; label: string }
> = {
  PEN: { symbol: "S/ ", rateFromPen: 1, locale: "es-PE", label: "PEN (S/)" },
  USD: { symbol: "$", rateFromPen: 1 / 3.75, locale: "en-US", label: "USD ($)" },
};

export function convertPrice(
  amountPen: number,
  currency: SupportedCurrency = "PEN"
): number {
  const { rateFromPen } = CURRENCY_CONFIG[currency] ?? CURRENCY_CONFIG.PEN;
  return Number((amountPen * rateFromPen).toFixed(2));
}

export function formatPrice(
  amountPen: number,
  currency: SupportedCurrency = "PEN"
): string {
  const converted = convertPrice(amountPen, currency);
  const { symbol } = CURRENCY_CONFIG[currency] ?? CURRENCY_CONFIG.PEN;
  return `${symbol}${converted.toFixed(2)}`;
}
