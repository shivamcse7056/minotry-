import type { AppliedOfferInfo, Product } from "@/types/storefront.types";
import { formatPrice } from "./pricing";

export function buildWhatsAppShareUrl(
  product: Product,
  url: string,
  offer?: AppliedOfferInfo | null
): string {
  const finalPrice = offer ? offer.finalPrice : product.price;
  const lines = [
    `Check out *${product.name}* on Mintory!`,
    `SKU: ${product.sku}`,
    offer && offer.savingsAmount > 0
      ? `Offer Price: ${formatPrice(finalPrice)} (${offer.discountPercent}% OFF applied — MRP ${formatPrice(offer.originalPrice)})`
      : `Price: ${formatPrice(finalPrice)}`,
    `View product: ${url}`,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function getAbsoluteProductUrl(sku: string, offerId?: string): string {
  const path = offerId
    ? `/products/${encodeURIComponent(sku)}?offer=${encodeURIComponent(offerId)}`
    : `/products/${encodeURIComponent(sku)}`;

  if (typeof window === "undefined") return path;
  return `${window.location.origin}${path}`;
}

export async function shareProductLink(params: {
  title: string;
  text: string;
  url: string;
}): Promise<"shared" | "copied" | "failed"> {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share(params);
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "failed";
      }
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(params.url);
      return "copied";
    } catch {
      return "failed";
    }
  }

  return "failed";
}
