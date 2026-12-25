"use client";

import React from "react";
import Link from "next/link";
import {
  Coffee,
  Headphones,
  LampDesk,
  Laptop,
  Package,
  Shield,
} from "lucide-react";
import { useCategoriesQuery } from "@/queries/storefront.queries";
import type { CategoryItem } from "@/types/storefront.types";

const ICON_MAP: Record<
  CategoryItem["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  laptop: Laptop,
  headphones: Headphones,
  cup: Coffee,
  package: Package,
  lamp: LampDesk,
  shield: Shield,
};

export function CategoryShowcase() {
  const { data: categories = [] } = useCategoriesQuery();

  return (
    <section
      id="categories"
      aria-label="Shop by category"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Explore Stock
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink mt-1">
            Shop by Category
          </h2>
        </div>

        <Link
          href="/products"
          className="text-xs sm:text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {categories.map((cat) => {
          const Icon = ICON_MAP[cat.iconKey];
          return (
            <Link
              key={cat.id}
              href={`/products?category=${encodeURIComponent(cat.slug)}`}
              className="group flex flex-col items-start gap-3 rounded-2xl border border-ink/10 bg-surface p-4 text-left transition-all duration-300 ease-in-out hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-md hover:shadow-ink/[0.04]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 ease-in-out group-hover:bg-primary group-hover:text-surface">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug text-ink">
                  {cat.name}
                </p>
                <p className="text-[11px] font-mono mt-1 text-ink/50">
                  {cat.itemCount} items
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
