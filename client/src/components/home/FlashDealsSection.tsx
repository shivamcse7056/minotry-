"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useProductsQuery } from "@/queries/storefront.queries";
import { ProductCard } from "./ProductCard";

export function FlashDealsSection() {
  const { data: products = [] } = useProductsQuery();
  const { wishlistSet, addItem, toggleSaved } = useCart();

  const flashProducts = useMemo(
    () => products.filter((p) => p.tags.includes("flash")).slice(0, 4),
    [products]
  );

  return (
    <section
      id="new-arrivals"
      aria-label="New arrivals"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
          New Arrivals
        </h2>

        <Link
          href="/products?sort=newest"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200 ease-in-out"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {flashProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            showStockProgress
            isWishlisted={wishlistSet.has(product.id)}
            onAddToCart={addItem}
            onToggleWishlist={toggleSaved}
          />
        ))}
      </div>
    </section>
  );
}
