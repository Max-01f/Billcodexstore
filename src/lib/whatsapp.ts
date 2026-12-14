import { formatPrice, type SupportedCurrency } from "@/lib/currency";
import type { CartItem } from "@/store/cart-store";
import type { SupportedLanguage } from "@/store/language-store";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "51926011983";

export const WHATSAPP_DISPLAY = "+51 926 011 983";

function buildWaUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getShortProductLabel(
  productName: string,
  variantName: string
): string {
  const cleanProduct = productName.replace(/\s*\([^)]*\)/g, "").trim();
  const cleanVariant = variantName
    .replace(/\s*[—–-]\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanVariant) return cleanProduct;

  const firstWord = cleanProduct.split(/\s+/)[0]?.toLowerCase() || "";
  if (firstWord && cleanVariant.toLowerCase().includes(firstWord)) {
    return cleanVariant;
  }

  return `${cleanProduct} ${cleanVariant}`.trim();
}

export function buildWhatsAppProductUrl(params: {
  productName: string;
  variantName: string;
  priceText?: string;
  lang?: SupportedLanguage;
  productUrl?: string;
}): string {
  const lang = params.lang || "es";
  const shortLabel = getShortProductLabel(
    params.productName,
    params.variantName
  );
  const pricePart = params.priceText
    ? ` (${params.priceText.replace(/\s*\((PEN|USD)\)$/i, "").trim()})`
    : "";

  const message =
    lang === "en"
      ? `Hi BillCodex, I'd like to buy ${shortLabel}${pricePart}.`
      : `Hola BillCodex, deseo adquirir ${shortLabel}${pricePart}.`;

  return buildWaUrl(message);
}

export function buildWhatsAppCartUrl(params: {
  items: CartItem[];
  currency: SupportedCurrency;
  lang?: SupportedLanguage;
  couponCode?: string | null;
  discountUsd?: number;
  orderNumber?: string;
}): string {
  const { items, currency, discountUsd = 0, lang = "es" } = params;
  const subtotalPen = items.reduce(
    (acc, i) => acc + i.priceUsd * i.quantity,
    0
  );
  const totalPen = Math.max(0, subtotalPen - discountUsd);

  const header =
    lang === "en"
      ? "Hi BillCodex, I'd like to buy:"
      : "Hola BillCodex, deseo adquirir:";

  const lines = [
    header,
    ...items.map((item) => {
      const label = getShortProductLabel(item.productName, item.variantName);
      const itemPrice = formatPrice(item.priceUsd * item.quantity, currency);
      return `- ${item.quantity}x ${label} (${itemPrice})`;
    }),
    `Total: ${formatPrice(totalPen, currency)} (${currency})`,
  ];

  return buildWaUrl(lines.join("\n"));
}

export function buildWhatsAppSupportUrl(
  customMessage?: string,
  lang: SupportedLanguage = "es"
): string {
  const message =
    customMessage ||
    (lang === "en"
      ? "Hi BillCodex, I need help with a license or warranty."
      : "Hola BillCodex, necesito ayuda con una licencia o garantia.");
  return buildWaUrl(message);
}
