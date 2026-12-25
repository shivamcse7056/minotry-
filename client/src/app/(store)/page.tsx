import {
  CategoryShowcase,
  FeaturedProductsSection,
  FlashDealsSection,
  OfferHeroCarousel,
  PromoBanner,
  TrustStrip,
} from "@/components/home";

export default function StoreHomePage() {
  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20 pb-14 sm:pb-20">
      <OfferHeroCarousel />
      <TrustStrip />
      <CategoryShowcase />
      <FlashDealsSection />
      <FeaturedProductsSection />
      <PromoBanner />
    </div>
  );
}
