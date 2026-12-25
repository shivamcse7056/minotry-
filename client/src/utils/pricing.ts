import { STOREFRONT_CONSTANTS } from "@/constants";
import type { AppliedOfferInfo, OfferSlide, Product } from "@/types/storefront.types";

export function formatPrice(amount: number): string {
  return `${STOREFRONT_CONSTANTS.CURRENCY_SYMBOL}${Math.round(amount).toLocaleString("en-IN")}`;
}

/**
 * Computes auto-applied offer pricing for a product page.
 * Hero offer (?offer=<id>) takes priority when matching the product;
 * otherwise falls back to the product's built-in MRP / autoOffer savings.
 */
export function resolveProductOffer(
  product: Product,
  heroOffer?: OfferSlide
): AppliedOfferInfo | null {
  const baseMrp =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice
      : product.price;

  if (heroOffer && heroOffer.discountPercent > 0) {
    // Apply hero offer percent to product sale price (or MRP if higher discount)
    const discounted = Math.round(
      product.price * (1 - heroOffer.discountPercent / 100)
    );
    const finalPrice = Math.max(99, discounted);
    const savingsAmount = Math.max(0, baseMrp - finalPrice);

    return {
      offerId: heroOffer.id,
      label: `${heroOffer.discountLabel} Offer Applied`,
      discountPercent: heroOffer.discountPercent,
      originalPrice: baseMrp,
      finalPrice,
      savingsAmount: savingsAmount > 0 ? savingsAmount : baseMrp - finalPrice,
    };
  }

  if (product.autoOfferPercent && product.autoOfferPercent > 0) {
    const finalPrice = Math.round(
      product.price * (1 - product.autoOfferPercent / 100)
    );
    const savingsAmount = Math.max(0, baseMrp - finalPrice);
    return {
      label: product.autoOfferLabel ?? `${product.autoOfferPercent}% Offer Applied`,
      discountPercent: product.autoOfferPercent,
      originalPrice: baseMrp,
      finalPrice,
      savingsAmount,
    };
  }

  if (product.originalPrice && product.originalPrice > product.price) {
    const savingsAmount = product.originalPrice - product.price;
    const discountPercent = Math.round(
      (savingsAmount / product.originalPrice) * 100
    );
    return {
      label: `${discountPercent}% Instant Savings`,
      discountPercent,
      originalPrice: product.originalPrice,
      finalPrice: product.price,
      savingsAmount,
    };
  }

  return null;
}

export function getOfferProductUrl(offer: OfferSlide): string {
  return `/products/${encodeURIComponent(offer.targetSku)}?offer=${encodeURIComponent(offer.id)}`;
}

export function getProductUrl(sku: string): string {
  return `/products/${encodeURIComponent(sku)}`;
}
