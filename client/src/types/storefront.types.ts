export interface OfferSlide {
  id: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaLabel: string;
  secondaryLabel: string;
  targetSku: string;
  discountPercent: number;
  discountLabel: string;
  expiresInHours?: number;
  imageSrc: string;
  imageAlt: string;
  tone: "primary" | "ink";
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  itemCount: number;
  description: string;
  iconKey: "laptop" | "headphones" | "cup" | "package" | "lamp" | "shield";
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  maxStock: number;
  badge?: string;
  tags: Array<"bestseller" | "new" | "top-rated" | "flash">;
  imageSrc: string;
  gallery: string[];
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  createdAt: string;
  autoOfferLabel?: string;
  autoOfferPercent?: number;
}

export interface AppliedOfferInfo {
  offerId?: string;
  label: string;
  discountPercent: number;
  originalPrice: number;
  finalPrice: number;
  savingsAmount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  unitPrice: number;
  originalUnitPrice: number;
  appliedOfferLabel?: string;
  appliedDiscountPercent?: number;
}
