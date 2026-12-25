"use client";

import React from "react";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { STOREFRONT_CONSTANTS, type ProductSortKey } from "@/constants";

export const ProductSortBar = React.memo(function ProductSortBar({
  totalCount,
  filteredCount,
  sortBy,
  onSortChange,
  onOpenMobileFilters,
  activeFilterCount,
}: {
  totalCount: number;
  filteredCount: number;
  sortBy: ProductSortKey;
  onSortChange: (nextSort: ProductSortKey) => void;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-surface px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="inline-flex lg:hidden items-center gap-2 rounded-xl border border-ink/15 bg-ink/[0.03] px-3 py-2 text-xs font-semibold text-ink hover:border-primary/40 cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] text-surface">
              {activeFilterCount}
            </span>
          )}
        </button>

        <p className="text-xs sm:text-sm text-ink/65">
          Showing{" "}
          <span className="font-mono font-bold text-ink">{filteredCount}</span>{" "}
          of <span className="font-mono font-semibold text-ink">{totalCount}</span>{" "}
          products
        </p>
      </div>

      <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink/65">
        <ArrowUpDown className="h-3.5 w-3.5 text-primary hidden sm:inline" />
        <span className="hidden sm:inline font-medium">Sort:</span>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as ProductSortKey)}
          aria-label="Sort products"
          className="min-h-[38px] rounded-xl border border-ink/15 bg-surface px-3 text-xs sm:text-sm font-semibold text-ink cursor-pointer hover:border-primary/40 focus:border-primary"
        >
          {STOREFRONT_CONSTANTS.SORT_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
});
