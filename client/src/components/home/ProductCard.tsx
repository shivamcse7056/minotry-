"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Heart, Plus, Star } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import type { Product } from "@/types/storefront.types";
import { cn } from "@/utils/cn";
import { formatPrice, getProductUrl } from "@/utils/pricing";

export interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  showStockProgress?: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export const ProductCard = React.memo(function ProductCard({
  product,
  isWishlisted,
  showStockProgress = false,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      onAddToCart(product);
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1200);
    },
    [onAddToCart, product]
  );

  const handleWishlist = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      onToggleWishlist(product);
    },
    [onToggleWishlist, product]
  );

  const productHref = getProductUrl(product.sku);
  const stockPercent = Math.min(
    100,
    Math.round(((product.maxStock - product.stock) / product.maxStock) * 100)
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface transition-all duration-300 ease-in-out hover:border-primary/35 hover:shadow-lg hover:shadow-ink/[0.06]">
      {/* Image area linking directly to product page; wishlist button sits as a sibling */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/[0.03]">
        <Link
          href={productHref}
          aria-label={`View ${product.name}`}
          className="relative block h-full w-full"
        >
          <Image
            src={product.imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />

          {product.badge && (
            <Badge
              variant="solid"
              className="absolute left-2.5 top-2.5 text-[10px] sm:text-[11px] font-mono"
            >
              {product.badge}
            </Badge>
          )}
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={isWishlisted}
          className={cn(
            "absolute right-2.5 top-2.5 z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 ease-in-out cursor-pointer pointer-events-auto",
            isWishlisted
              ? "border-primary bg-primary text-surface"
              : "border-ink/12 bg-surface/90 text-ink/70 hover:text-primary"
          )}
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-4">
        <div className="flex items-center justify-end text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-mono font-semibold text-primary">
            <Star className="h-3 w-3 fill-primary text-primary" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={productHref}
          className="text-sm sm:text-[15px] font-bold text-ink hover:text-primary leading-snug line-clamp-2 min-h-[2.5rem] transition-colors duration-200 ease-in-out"
        >
          {product.name}
        </Link>

        {showStockProgress && (
          <div className="space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500 ease-in-out"
                style={{ width: `${stockPercent}%` }}
              />
            </div>
            <p className="text-[11px] font-mono text-ink/60">
              Only {product.stock} left in stock
            </p>
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div>
            <p className="text-base sm:text-lg font-bold font-mono text-ink leading-none">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="text-[11px] font-mono text-ink/45 line-through mt-1">
                {formatPrice(product.originalPrice)}
              </p>
            )}
          </div>

          <Button
            size="sm"
            variant={justAdded ? "ink" : "secondary"}
            onClick={handleAdd}
            leftIcon={
              justAdded ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )
            }
            className="shrink-0 transition-all duration-300 ease-in-out"
          >
            {justAdded ? "Added" : "Add"}
          </Button>
        </div>
      </div>
    </article>
  );
});
