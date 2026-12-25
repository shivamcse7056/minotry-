import type { OfferSlide } from "@/types/storefront.types";

export const HERO_OFFERS: OfferSlide[] = [
  {
    id: "offer-flash-40",
    badge: "New Arrival · Limited Stock",
    title: "Up to 40% Off",
    highlight: "Smart Workspace Essentials",
    subtitle:
      "Upgrade your desk with our flagship tactile mechanical keyboard. Limited-time savings available now.",
    ctaLabel: "Shop Offer Now",
    secondaryLabel: "Explore All Products",
    targetSku: "MNT-KB-401",
    discountPercent: 40,
    discountLabel: "40% OFF",
    expiresInHours: 11,
    imageSrc: "/images/hero-workspace.jpg",
    imageAlt: "Minimalist Mintory workspace desk setup",
    tone: "primary",
  },
  {
    id: "offer-audio-20",
    badge: "New Season Drop",
    title: "Flat 20% Off",
    highlight: "Studio Wireless Audio",
    subtitle:
      "Precision active noise cancellation designed for deep focus. Instant 20% discount on this new release.",
    ctaLabel: "View Offer Details",
    secondaryLabel: "Browse Catalog",
    targetSku: "MNT-AU-205",
    discountPercent: 20,
    discountLabel: "20% OFF",
    expiresInHours: 48,
    imageSrc: "/images/hero-audio.jpg",
    imageAlt: "Mintory wireless studio headphones showcase",
    tone: "ink",
  },
  {
    id: "offer-bundle-15",
    badge: "Bundle Spotlight",
    title: "Extra 15% Off",
    highlight: "7-in-1 Aluminum Desk Hub",
    subtitle:
      "Single-cable connectivity for 4K display, 100W charging, and high-speed transfers. Extra savings on this bundle.",
    ctaLabel: "Claim Hub Offer",
    secondaryLabel: "Compare Products",
    targetSku: "MNT-HB-309",
    discountPercent: 15,
    discountLabel: "15% OFF",
    imageSrc: "/images/hero-workspace.jpg",
    imageAlt: "Mintory desk hub and accessories bundle",
    tone: "primary",
  },
  {
    id: "offer-clearance-25",
    badge: "Warehouse Live Stock",
    title: "Flat 25% Off",
    highlight: "Insulated Steel Bottle",
    subtitle:
      "24-hour cold retention in a signature matte teal finish. Direct offer available for instant checkout.",
    ctaLabel: "Grab This Deal",
    secondaryLabel: "See All Deals",
    targetSku: "MNT-DR-118",
    discountPercent: 25,
    discountLabel: "25% OFF",
    expiresInHours: 24,
    imageSrc: "/images/hero-audio.jpg",
    imageAlt: "Mintory featured warehouse clearance item",
    tone: "ink",
  },
];

export function getOfferById(offerId?: string | null): OfferSlide | undefined {
  if (!offerId) return undefined;
  return HERO_OFFERS.find((o) => o.id === offerId);
}
