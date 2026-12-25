"use client";

import React from "react";
import { RotateCcw, Star } from "lucide-react";
import { Button, Checkbox } from "@/components/ui";
import {
  STOREFRONT_CONSTANTS,
  type PriceRangeKey,
} from "@/constants";
import type { CategoryItem } from "@/types/storefront.types";
import { cn } from "@/utils/cn";

export interface CatalogFilterState {
  category: string;
  priceRange: PriceRangeKey;
  minRating: number;
  inStockOnly: boolean;
  lowStockOnly: boolean;
  dealsOnly: boolean;
}

export const ProductFilters = React.memo(function ProductFilters({
  categories,
  filters,
  onChange,
  onReset,
  hasActiveFilters,
}: {
  categories: CategoryItem[];
  filters: CatalogFilterState;
  onChange: (patch: Partial<CatalogFilterState>) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-ink">
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2.5 border-t border-ink/10 pt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/55">
          Category
        </p>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onChange({ category: "all" })}
            className={cn(
              "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ease-in-out cursor-pointer",
              filters.category === "all"
                ? "bg-primary text-surface"
                : "text-ink/75 hover:bg-ink/5"
            )}
          >
            <span>All Categories</span>
          </button>
          {categories.map((cat) => {
            const active = filters.category === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChange({ category: cat.slug })}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ease-in-out cursor-pointer",
                  active
                    ? "bg-primary text-surface"
                    : "text-ink/75 hover:bg-ink/5"
                )}
              >
                <span className="truncate">{cat.name}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    active ? "text-surface/80" : "text-ink/45"
                  )}
                >
                  {cat.itemCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2.5 border-t border-ink/10 pt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/55">
          Price Range
        </p>
        <div className="flex flex-wrap gap-2">
          {STOREFRONT_CONSTANTS.PRICE_RANGES.map((range) => {
            const active = filters.priceRange === range.key;
            return (
              <button
                key={range.key}
                type="button"
                onClick={() => onChange({ priceRange: range.key })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ease-in-out cursor-pointer",
                  active
                    ? "border-primary bg-primary text-surface"
                    : "border-ink/15 bg-surface text-ink/75 hover:border-primary/40"
                )}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-2.5 border-t border-ink/10 pt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/55">
          Customer Rating
        </p>
        <div className="space-y-1">
          {STOREFRONT_CONSTANTS.RATING_OPTIONS.map((opt) => {
            const active = filters.minRating === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ minRating: opt.value })}
                className={cn(
                  "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ease-in-out cursor-pointer",
                  active
                    ? "bg-primary/12 text-primary font-semibold"
                    : "text-ink/75 hover:bg-ink/5"
                )}
              >
                {opt.value > 0 && (
                  <Star className="h-3.5 w-3.5 fill-primary text-primary shrink-0" />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability & Deals */}
      <div className="space-y-3 border-t border-ink/10 pt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/55">
          Availability &amp; Offers
        </p>
        <div className="flex flex-col gap-3">
          <Checkbox
            label="On Offer / New Arrivals only"
            checked={filters.dealsOnly}
            onChange={(e) => onChange({ dealsOnly: e.target.checked })}
          />
          <Checkbox
            label="In Stock only"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ inStockOnly: e.target.checked })}
          />
          <Checkbox
            label="Low stock / Selling fast (≤ 15)"
            checked={filters.lowStockOnly}
            onChange={(e) => onChange({ lowStockOnly: e.target.checked })}
          />
        </div>
      </div>

      {hasActiveFilters && (
        <Button fullWidth variant="outline" size="sm" onClick={onReset}>
          Clear all filters
        </Button>
      )}
    </div>
  );
});
