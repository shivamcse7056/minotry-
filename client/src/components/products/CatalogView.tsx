"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Search, SearchX, X } from "lucide-react";
import { ProductCard } from "@/components/home/ProductCard";
import { Button, Card } from "@/components/ui";
import {
  STOREFRONT_CONSTANTS,
  type PriceRangeKey,
  type ProductSortKey,
} from "@/constants";
import { getDiscountPercent } from "@/data/products.data";
import { useCart } from "@/hooks/useCart";
import {
  useCategoriesQuery,
  useProductsQuery,
} from "@/queries/storefront.queries";
import {
  ProductFilters,
  type CatalogFilterState,
} from "./ProductFilters";
import { ProductSortBar } from "./ProductSortBar";

const DEFAULT_FILTERS: CatalogFilterState = {
  category: "all",
  priceRange: "all",
  minRating: 0,
  inStockOnly: false,
  lowStockOnly: false,
  dealsOnly: false,
};

export function CatalogView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: products = [] } = useProductsQuery();
  const { data: categories = [] } = useCategoriesQuery();
  const { wishlistSet, addItem, toggleSaved } = useCart();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [sortBy, setSortBy] = useState<ProductSortKey>(
    (searchParams.get("sort") as ProductSortKey) || "featured"
  );
  const [filters, setFilters] = useState<CatalogFilterState>({
    ...DEFAULT_FILTERS,
    category: searchParams.get("category") ?? "all",
    dealsOnly: searchParams.get("deals") === "1",
    priceRange: (searchParams.get("price") as PriceRangeKey) || "all",
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync key filters cleanly into URL for shareable catalog links
  const syncUrl = useCallback(
    (nextQuery: string, nextSort: ProductSortKey, nextFilters: CatalogFilterState) => {
      const params = new URLSearchParams();
      if (nextQuery.trim()) params.set("q", nextQuery.trim());
      if (nextSort !== "featured") params.set("sort", nextSort);
      if (nextFilters.category !== "all") params.set("category", nextFilters.category);
      if (nextFilters.priceRange !== "all") params.set("price", nextFilters.priceRange);
      if (nextFilters.dealsOnly) params.set("deals", "1");
      const qs = params.toString();
      router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
    },
    [router]
  );

  const handleFilterChange = useCallback(
    (patch: Partial<CatalogFilterState>) => {
      setFilters((prev) => {
        const next = { ...prev, ...patch };
        syncUrl(query, sortBy, next);
        return next;
      });
    },
    [query, sortBy, syncUrl]
  );

  const handleSortChange = useCallback(
    (nextSort: ProductSortKey) => {
      setSortBy(nextSort);
      syncUrl(query, nextSort, filters);
    },
    [query, filters, syncUrl]
  );

  const handleReset = useCallback(() => {
    setQuery("");
    setSortBy("featured");
    setFilters(DEFAULT_FILTERS);
    router.replace("/products", { scroll: false });
  }, [router]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileFiltersOpen]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== "all") count++;
    if (filters.priceRange !== "all") count++;
    if (filters.minRating > 0) count++;
    if (filters.inStockOnly) count++;
    if (filters.lowStockOnly) count++;
    if (filters.dealsOnly) count++;
    if (query.trim()) count++;
    return count;
  }, [filters, query]);

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const range =
      STOREFRONT_CONSTANTS.PRICE_RANGES.find(
        (r) => r.key === filters.priceRange
      ) ?? STOREFRONT_CONSTANTS.PRICE_RANGES[0];

    const list = products.filter((p) => {
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const catMatch =
        filters.category === "all" || p.categorySlug === filters.category;
      const priceMatch = p.price >= range.min && p.price <= range.max;
      const ratingMatch = p.rating >= filters.minRating;
      const stockMatch = !filters.inStockOnly || p.stock > 0;
      const lowStockMatch = !filters.lowStockOnly || p.stock <= 15;
      const dealMatch =
        !filters.dealsOnly ||
        p.tags.includes("flash") ||
        getDiscountPercent(p) > 0;

      return (
        searchMatch &&
        catMatch &&
        priceMatch &&
        ratingMatch &&
        stockMatch &&
        lowStockMatch &&
        dealMatch
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "discount-desc":
        sorted.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      case "newest":
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      default:
        break;
    }

    return sorted;
  }, [products, query, filters, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-6 pb-16">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs sm:text-sm text-ink/55"
      >
        <Link href="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-ink">All Products</span>
      </nav>

      {/* Header + SKU/Product Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Verified Warehouse Catalog
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mt-1">
            All Products
          </h1>
          <p className="text-sm text-ink/65 mt-1">
            Search by product name or unique SKU code (e.g.{" "}
            <span className="font-mono font-semibold text-ink">MNT-KB-401</span>).
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const v = e.target.value;
              setQuery(v);
              syncUrl(v, sortBy, filters);
            }}
            placeholder="Search name or SKU code..."
            aria-label="Search products by name or SKU"
            className="h-11 w-full rounded-xl border border-ink/15 bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-ink/40 focus:border-primary transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-28">
          <Card padding="md">
            <ProductFilters
              categories={categories}
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
              hasActiveFilters={activeFilterCount > 0}
            />
          </Card>
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-9 space-y-5">
          <ProductSortBar
            totalCount={products.length}
            filteredCount={filteredAndSorted.length}
            sortBy={sortBy}
            onSortChange={handleSortChange}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            activeFilterCount={activeFilterCount}
          />

          {filteredAndSorted.length === 0 ? (
            <Card subtle className="flex flex-col items-center justify-center py-16 text-center gap-3">
              <SearchX className="h-9 w-9 text-ink/35" />
              <p className="text-base font-bold text-ink">
                No products match these filters
              </p>
              <p className="text-sm text-ink/60 max-w-sm">
                Try broadening your price range, clearing the SKU search, or resetting filters.
              </p>
              <Button variant="outline" size="sm" onClick={handleReset} className="mt-1">
                Reset all filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {filteredAndSorted.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showStockProgress={filters.dealsOnly || filters.lowStockOnly}
                  isWishlisted={wishlistSet.has(product.id)}
                  onAddToCart={addItem}
                  onToggleWishlist={toggleSaved}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div
            className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-[86%] max-w-sm flex-col bg-surface shadow-2xl shadow-ink/25">
            <div className="flex h-16 items-center justify-between border-b border-ink/10 px-5">
              <h2 className="text-base font-bold text-ink">Filter Products</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-ink/60 hover:bg-ink/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <ProductFilters
                categories={categories}
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleReset}
                hasActiveFilters={activeFilterCount > 0}
              />
            </div>
            <div className="border-t border-ink/10 p-4 safe-pb">
              <Button
                fullWidth
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {filteredAndSorted.length} products
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
