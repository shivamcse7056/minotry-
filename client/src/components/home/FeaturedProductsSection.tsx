"use client";

import React, { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui";
import { STOREFRONT_CONSTANTS, type ProductTabKey } from "@/constants";
import { useCart } from "@/hooks/useCart";
import { useProductsQuery } from "@/queries/storefront.queries";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setSearchQuery,
  setSelectedCategory,
} from "@/store/slices/cart.slice";
import {
  selectSearchQuery,
  selectSelectedCategory,
} from "@/store/selectors/cart.selectors";
import { cn } from "@/utils/cn";
import { ProductCard } from "./ProductCard";

export function FeaturedProductsSection() {
  const dispatch = useAppDispatch();
  const { data: products = [] } = useProductsQuery();
  const { wishlistSet, addItem, toggleSaved } = useCart();

  const searchQuery = useAppSelector(selectSearchQuery);
  const selectedCategory = useAppSelector(selectSelectedCategory);
  const [activeTab, setActiveTab] = useState<ProductTabKey>("all");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const tabMatch =
        activeTab === "all" || product.tags.includes(activeTab);
      const categoryMatch =
        selectedCategory === "all" ||
        product.categorySlug === selectedCategory;
      const searchMatch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q);
      return tabMatch && categoryMatch && searchMatch;
    });
  }, [products, activeTab, selectedCategory, searchQuery]);

  return (
    <section
      id="featured"
      aria-label="Featured products"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Curated Catalog
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink mt-1">
            Featured Inventory
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Product filter tabs"
        >
          {STOREFRONT_CONSTANTS.PRODUCT_TABS.map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  selected
                    ? "border-primary bg-primary text-surface"
                    : "border-ink/15 bg-surface text-ink/75 hover:border-primary/40"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-ink/10 bg-ink/[0.02] py-14 px-6 text-center gap-3">
          <SearchX className="h-8 w-8 text-ink/40" />
          <p className="text-base font-bold text-ink">No matching products</p>
          <p className="text-sm text-ink/60">
            Try clearing your search or category filter.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setActiveTab("all");
              dispatch(setSearchQuery(""));
              dispatch(setSelectedCategory("all"));
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistSet.has(product.id)}
              onAddToCart={addItem}
              onToggleWishlist={toggleSaved}
            />
          ))}
        </div>
      )}
    </section>
  );
}
