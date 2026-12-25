"use client";

import React, { useCallback, useState } from "react";
import { CheckCircle2, RotateCcw, Truck } from "lucide-react";
import { Card } from "@/components/ui";
import type { Product } from "@/types/storefront.types";
import { cn } from "@/utils/cn";

type InfoTab = "description" | "specs" | "shipping";

const TABS: Array<{ key: InfoTab; label: string }> = [
  { key: "description", label: "Description & Highlights" },
  { key: "specs", label: "Specifications" },
  { key: "shipping", label: "Shipping & Returns" },
];

export const ProductInfoTabs = React.memo(function ProductInfoTabs({
  product,
}: {
  product: Product;
}) {
  const [activeTab, setActiveTab] = useState<InfoTab>("description");

  const handleTabKeyDown = useCallback(
    (index: number) => (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveTab(TABS[(index + 1) % TABS.length].key);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveTab(TABS[(index - 1 + TABS.length) % TABS.length].key);
      } else if (event.key === "Home") {
        event.preventDefault();
        setActiveTab(TABS[0].key);
      } else if (event.key === "End") {
        event.preventDefault();
        setActiveTab(TABS[TABS.length - 1].key);
      }
    },
    []
  );

  return (
    <Card padding="none" className="overflow-hidden">
      <div
        role="tablist"
        aria-label="Product information"
        className="relative z-10 flex overflow-x-auto border-b border-ink/10 bg-ink/[0.02]"
      >
        {TABS.map((tab, idx) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              id={`tab-${tab.key}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${tab.key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.key)}
              onKeyDown={handleTabKeyDown(idx)}
              className={cn(
                "relative shrink-0 border-b-2 px-5 py-4 text-sm font-semibold transition-all duration-300 ease-in-out cursor-pointer pointer-events-auto",
                active
                  ? "border-primary text-primary bg-surface"
                  : "border-transparent text-ink/60 hover:text-ink"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-7 transition-opacity duration-300 ease-in-out">
        {activeTab === "description" && (
          <div
            id="panel-description"
            role="tabpanel"
            aria-labelledby="tab-description"
            className="space-y-5 max-w-3xl"
          >
            <p className="text-sm sm:text-[15px] leading-relaxed text-ink/80">
              {product.description}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink/80"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "specs" && (
          <dl
            id="panel-specs"
            role="tabpanel"
            aria-labelledby="tab-specs"
            className="divide-y divide-ink/10 max-w-2xl"
          >
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 text-sm"
              >
                <dt className="font-medium text-ink/60">{spec.label}</dt>
                <dd className="font-mono font-semibold text-ink">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {activeTab === "shipping" && (
          <div
            id="panel-shipping"
            role="tabpanel"
            aria-labelledby="tab-shipping"
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Truck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">
                  Same-Day Dispatch
                </p>
                <p className="text-xs leading-relaxed text-ink/65 mt-1">
                  Orders placed before 4 PM ship the same business day. Free
                  express delivery applies automatically above ₹999.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <RotateCcw className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">
                  Easy 30-Day Returns
                </p>
                <p className="text-xs leading-relaxed text-ink/65 mt-1">
                  Reference your order ID for instant exchange or refund support
                  within 30 days of delivery.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
});
