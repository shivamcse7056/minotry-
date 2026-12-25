import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogView } from "@/components/products/CatalogView";
import { Skeleton } from "@/components/ui";

export const metadata: Metadata = {
  title: "All Products — Mintory",
  description:
    "Browse all Mintory inventory products with SKU search, category, price, rating, and deal filters.",
};

export default function ProductsCatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <Skeleton className="h-72" />
            <Skeleton className="h-72" />
            <Skeleton className="h-72" />
            <Skeleton className="h-72" />
          </div>
        </div>
      }
    >
      <CatalogView />
    </Suspense>
  );
}
