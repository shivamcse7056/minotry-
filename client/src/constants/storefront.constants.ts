export const STOREFRONT_CONSTANTS = {
  HERO_AUTOPLAY_MS: 5200,
  ANNOUNCEMENT_BAR: {
    TEXT: "Free express delivery on orders above ₹999 · Offers apply automatically on every product page",
  },
  FREE_SHIPPING_THRESHOLD: 999,
  FLAT_SHIPPING_FEE: 79,
  CURRENCY_SYMBOL: "₹",
  NAV_LINKS: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Offers", href: "/#offers" },
    { label: "New Arrivals", href: "/#new-arrivals" },
  ] as const,
  PRODUCT_TABS: [
    { key: "all", label: "All Products" },
    { key: "bestseller", label: "Bestsellers" },
    { key: "new", label: "New Arrivals" },
    { key: "top-rated", label: "Top Rated" },
  ] as const,
  SORT_OPTIONS: [
    { key: "featured", label: "Featured" },
    { key: "price-asc", label: "Price: Low to High" },
    { key: "price-desc", label: "Price: High to Low" },
    { key: "rating-desc", label: "Top Rated" },
    { key: "discount-desc", label: "Biggest Discount" },
    { key: "newest", label: "Newest First" },
  ] as const,
  PRICE_RANGES: [
    { key: "all", label: "Any Price", min: 0, max: Number.POSITIVE_INFINITY },
    { key: "under-1000", label: "Under ₹1,000", min: 0, max: 1000 },
    { key: "1000-2500", label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
    { key: "2500-plus", label: "₹2,500 & Above", min: 2500, max: Number.POSITIVE_INFINITY },
  ] as const,
  RATING_OPTIONS: [
    { value: 0, label: "All Ratings" },
    { value: 4.5, label: "4.5★ & up" },
    { value: 4.7, label: "4.7★ & up" },
    { value: 4.8, label: "4.8★ & up" },
  ] as const,
  FOOTER_COLUMNS: [
    {
      title: "Shop",
      links: [
        { label: "All Products", href: "/products" },
        { label: "New Arrivals", href: "/products?sort=newest" },
        { label: "Special Offers", href: "/products?deals=1" },
        { label: "Top Rated", href: "/products?sort=rating-desc" },
      ],
    },
    {
      title: "Categories",
      links: [
        { label: "Workspace Gear", href: "/products?category=workspace" },
        { label: "Smart Audio", href: "/products?category=audio" },
        { label: "Drinkware", href: "/products?category=drinkware" },
        { label: "Desk Lighting", href: "/products?category=lighting" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Shipping & Delivery", href: "/#trust" },
        { label: "Easy 30-Day Returns", href: "/#trust" },
        { label: "Live Offer Showcase", href: "/#offers" },
        { label: "Help Center", href: "/#trust" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Active Sessions", href: "/sessions" },
        { label: "Account Settings", href: "/settings" },
        { label: "Sign In", href: "/login" },
      ],
    },
  ] as const,
} as const;

export type ProductTabKey = (typeof STOREFRONT_CONSTANTS.PRODUCT_TABS)[number]["key"];
export type ProductSortKey = (typeof STOREFRONT_CONSTANTS.SORT_OPTIONS)[number]["key"];
export type PriceRangeKey = (typeof STOREFRONT_CONSTANTS.PRICE_RANGES)[number]["key"];
