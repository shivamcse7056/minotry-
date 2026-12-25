"use client";

import React, { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Copy,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/components/home/ProductCard";
import { Badge, Card } from "@/components/ui";
import { getOfferById } from "@/data/offers.data";
import { useCart } from "@/hooks/useCart";
import { useProductsQuery } from "@/queries/storefront.queries";
import { useAppDispatch } from "@/store/hooks";
import { addToast } from "@/store/slices/ui.slice";
import type { Product } from "@/types/storefront.types";
import { formatPrice, resolveProductOffer } from "@/utils/pricing";
import { ProductActions } from "./ProductActions";
import { ProductGallery } from "./ProductGallery";
import { ProductInfoTabs } from "./ProductInfoTabs";

export function ProductDetailView({
  product,
  offerId,
}: {
  product: Product;
  offerId?: string;
}) {
  const dispatch = useAppDispatch();
  const { data: allProducts = [] } = useProductsQuery();
  const { wishlistSet, addItem, toggleSaved } = useCart();
  const [skuCopied, setSkuCopied] = useState(false);

  const heroOffer = useMemo(() => getOfferById(offerId), [offerId]);

  const appliedOffer = useMemo(
    () =>
      resolveProductOffer(
        product,
        heroOffer && heroOffer.targetSku.toLowerCase() === product.sku.toLowerCase()
          ? heroOffer
          : undefined
      ),
    [product, heroOffer]
  );

  const relatedProducts = useMemo(() => {
    const sameCategory = allProducts.filter(
      (p) => p.id !== product.id && p.categorySlug === product.categorySlug
    );
    const others = allProducts.filter(
      (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [allProducts, product.id, product.categorySlug]);

  const handleCopySku = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(product.sku);
    } catch {
      // Clipboard optional
    }
    setSkuCopied(true);
    dispatch(
      addToast({
        title: `SKU ${product.sku} copied`,
        description: "Use this unique code to look up or share the item anytime.",
        variant: "primary",
      })
    );
    window.setTimeout(() => setSkuCopied(false), 1800);
  }, [product.sku, dispatch]);

  const stockPercent = Math.min(
    100,
    Math.round(((product.maxStock - product.stock) / product.maxStock) * 100)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-12 sm:space-y-16 pb-16">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink/55"
      >
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/products" className="hover:text-primary transition-colors">
          Products
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/products?category=${encodeURIComponent(product.categorySlug)}`}
          className="hover:text-primary transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-ink truncate max-w-[200px] sm:max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Split Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <ProductGallery
            images={product.gallery}
            alt={product.name}
            offerBadge={
              appliedOffer ? `${appliedOffer.discountPercent}% OFF APPLIED` : product.badge
            }
          />
        </div>

        {/* Details & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{product.category}</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink/80">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  <span className="font-mono">{product.rating.toFixed(1)}</span>
                  <span className="text-ink/50 font-normal">
                    ({product.reviewCount} reviews)
                  </span>
                </span>
              </div>

              {/* Unique SKU chip with one-tap copy */}
              <button
                type="button"
                onClick={handleCopySku}
                title="Copy unique SKU code"
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 bg-ink/[0.03] px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/80 hover:border-primary/40 hover:text-primary transition-colors duration-200 ease-in-out cursor-pointer"
              >
                <span>SKU: {product.sku}</span>
                {skuCopied ? (
                  <Check className="h-3 w-3 text-primary" />
                ) : (
                  <Copy className="h-3 w-3 opacity-70" />
                )}
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink leading-tight">
              {product.name}
            </h1>

            <p className="text-sm sm:text-[15px] text-ink/70 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Pricing & Auto-Applied Offer Box */}
          <Card
            subtle
            padding="md"
            className={
              appliedOffer
                ? "border-primary/30 bg-primary/[0.06] space-y-2.5"
                : "space-y-2"
            }
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <p className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-ink">
                {formatPrice(appliedOffer ? appliedOffer.finalPrice : product.price)}
              </p>

              {appliedOffer && appliedOffer.savingsAmount > 0 && (
                <>
                  <p className="text-base font-mono text-ink/45 line-through">
                    {formatPrice(appliedOffer.originalPrice)}
                  </p>
                  <Badge variant="solid" className="font-mono">
                    Save {formatPrice(appliedOffer.savingsAmount)}
                  </Badge>
                </>
              )}
            </div>

            {appliedOffer ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>
                  {appliedOffer.label} — discount automatically applied (no code needed).
                </span>
              </div>
            ) : (
              <p className="text-xs text-ink/55">
                Inclusive of all taxes · Express warehouse dispatch.
              </p>
            )}
          </Card>

          {/* Live Stock Status */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <PackageCheck className="h-4 w-4 text-primary" />
                {product.stock > 10
                  ? `In Stock (${product.stock} units available)`
                  : `Selling Fast — Only ${product.stock} units left`}
              </span>
              <span className="font-mono text-ink/55">{stockPercent}% claimed</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-primary transition-all duration-700 ease-in-out"
                style={{ width: `${stockPercent}%` }}
              />
            </div>
          </div>

          {/* Buy Now, Add to Cart, Share & WhatsApp Share */}
          <ProductActions product={product} appliedOffer={appliedOffer} />

          {/* Guarantees Row */}
          <div className="grid grid-cols-3 gap-3 border-t border-ink/10 pt-5 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <Truck className="h-4 w-4 text-primary shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-ink/75">
                Free ship ₹999+
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <RotateCcw className="h-4 w-4 text-primary shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-ink/75">
                30-day returns
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-ink/75">
                Verified SKU
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description / Specs / Shipping */}
      <ProductInfoTabs product={product} />

      {/* Related Products */}
      <section aria-label="Related products" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              You Might Also Like
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink mt-1">
              Related Inventory
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {relatedProducts.map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              isWishlisted={wishlistSet.has(rel.id)}
              onAddToCart={addItem}
              onToggleWishlist={toggleSaved}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
