import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui";
import { ROUTES } from "@/constants";

export function PromoBanner() {
  return (
    <section
      aria-label="Bundle promotion"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl bg-primary text-surface p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-60 w-60 rounded-full border-[28px] border-surface/10"
        />

        <div className="relative z-10 max-w-xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/15 px-3 py-1 text-xs font-semibold border border-surface/20">
            <Sparkles className="h-3.5 w-3.5" />
            Featured Spotlight Offer
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Equip your desk &amp; unlock automatic offer savings right on the product page.
          </h2>
          <p className="text-sm text-surface/80">
            No coupon codes to copy or paste — click straight through and your
            discount is already applied.
          </p>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
          <Link href="/products/MNT-HB-309?offer=offer-bundle-15">
            <Button
              size="lg"
              fullWidth
              className="bg-surface text-ink hover:bg-surface/90"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View Desk Hub Offer
            </Button>
          </Link>
          <Link href={ROUTES.REGISTER}>
            <Button
              size="lg"
              variant="ghost"
              fullWidth
              className="border border-surface/35 text-surface hover:bg-surface/15 hover:text-surface"
            >
              Create Account
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
