"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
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
      id="flash-deals"
      aria-label="Flash deals"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Zap className="h-3.5 w-3.5 fill-primary" />
            Live Warehouse Drops
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
            Flash Deals — Selling Fast
          </h2>
        </div>

        <Link
          href="/products?deals=1"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200 ease-in-out"
        >
          View all deals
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
