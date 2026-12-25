import React from "react";
import { PackageCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Express Dispatch",
    description: "Free shipping above ₹999",
  },
  {
    icon: PackageCheck,
    title: "Live Inventory Sync",
    description: "Real-time warehouse stock counts",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description: "Hassle-free exchanges & refunds",
  },
  {
    icon: ShieldCheck,
    title: "Secure Auth & Checkout",
    description: "Two-token JWT session protection",
  },
];

export function TrustStrip() {
  return (
    <section
      id="trust"
      aria-label="Store guarantees"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-ink/10 bg-surface p-4 sm:p-5 shadow-sm shadow-ink/[0.02]">
        {TRUST_ITEMS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-ink leading-snug">
                {title}
              </p>
              <p className="text-[11px] sm:text-xs text-ink/55 mt-0.5 leading-snug">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
