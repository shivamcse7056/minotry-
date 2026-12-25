"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui";
import { STOREFRONT_CONSTANTS } from "@/constants";
import { useCarousel } from "@/hooks/useCarousel";
import { useOffersQuery } from "@/queries/storefront.queries";
import { cn } from "@/utils/cn";
import { getOfferProductUrl } from "@/utils/pricing";

function formatDealClock(targetMs: number): string {
  const diff = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  const hrs = Math.floor(diff / 3600);
  const mins = Math.floor((diff % 3600) / 60);
  const secs = diff % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(
    secs
  ).padStart(2, "0")}`;
}

export function OfferHeroCarousel() {
  const { data: offers = [] } = useOffersQuery();

  const {
    activeIndex,
    goTo,
    next,
    prev,
    onTouchStart,
    onTouchEnd,
  } = useCarousel({
    total: offers.length,
    intervalMs: STOREFRONT_CONSTANTS.HERO_AUTOPLAY_MS,
  });

  const [dealEndMs] = useState(
    () => Date.now() + 11 * 3600 * 1000 + 24 * 60 * 1000
  );
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () => setClock(formatDealClock(dealEndMs));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [dealEndMs]);

  const handlePrevClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      prev();
    },
    [prev]
  );

  const handleNextClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      next();
    },
    [next]
  );

  const handleDotClick = useCallback(
    (index: number) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      goTo(index);
    },
    [goTo]
  );

  if (offers.length === 0) return null;

  const activeOffer = offers[activeIndex];
  const isPrimary = activeOffer?.tone === "primary";

  return (
    <section
      id="offers"
      aria-label="Featured offers carousel"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl text-surface shadow-xl shadow-ink/10 transition-colors duration-700 ease-in-out",
          isPrimary ? "bg-primary" : "bg-ink"
        )}
      >
        {/* Decorative geometric rings strictly derived from SURFACE opacity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border-[42px] border-surface/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -bottom-24 h-64 w-64 rounded-full bg-surface/[0.05]"
        />

        {/* Smooth horizontal sliding track (ease-in-out) */}
        <div
          className="relative z-10 flex w-full transition-transform duration-700 ease-in-out will-change-transform"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {offers.map((offer, idx) => {
            const offerHref = getOfferProductUrl(offer);
            return (
              <div
                key={offer.id}
                aria-hidden={idx !== activeIndex}
                className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10 p-6 sm:p-10 lg:p-12 xl:p-14 min-h-[450px] lg:min-h-[490px]"
              >
                {/* Left: Offer Copy & Direct PDP Navigation */}
                <div className="lg:col-span-6 space-y-5 sm:space-y-6 order-2 lg:order-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/15 px-3 py-1 text-xs font-semibold tracking-wide text-surface border border-surface/20">
                      {offer.badge}
                    </span>
                    {offer.expiresInHours && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/30 px-3 py-1 font-mono text-xs font-medium text-surface/95 border border-surface/15">
                        <Clock className="h-3.5 w-3.5" />
                        {clock}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Link
                      href={offerHref}
                      className="group block focus:outline-none"
                    >
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-bold tracking-tight leading-[1.08] transition-opacity duration-300 ease-in-out group-hover:opacity-90">
                        {offer.title}
                        <span className="block text-surface/85 mt-1">
                          {offer.highlight}
                        </span>
                      </h1>
                    </Link>
                    <p className="text-sm sm:text-base text-surface/80 max-w-lg leading-relaxed pt-1">
                      {offer.subtitle}
                    </p>
                  </div>

                  {/* Auto-applied offer callout (NO coupon code!) */}
                  <div className="inline-flex items-center gap-2 rounded-xl border border-surface/25 bg-surface/10 px-3.5 py-2 text-xs font-medium text-surface/95">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      Offer applied automatically on product page ·{" "}
                      <span className="font-mono font-bold">
                        SKU {offer.targetSku}
                      </span>
                    </span>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <Link href={offerHref} className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        fullWidth
                        className="bg-surface text-ink hover:bg-surface/90 shadow-md shadow-ink/15 transition-all duration-300 ease-in-out"
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                      >
                        {offer.ctaLabel}
                      </Button>
                    </Link>
                    <Link href="/products" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        fullWidth
                        variant="ghost"
                        className="border border-surface/30 text-surface hover:bg-surface/15 hover:text-surface transition-all duration-300 ease-in-out"
                      >
                        {offer.secondaryLabel}
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Right: Clickable Product Showcase navigating directly to PDP */}
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <Link
                    href={offerHref}
                    aria-label={`View ${offer.highlight} with ${offer.discountLabel} automatically applied`}
                    className="group block relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] w-full overflow-hidden rounded-2xl border border-surface/20 bg-surface shadow-2xl shadow-ink/25"
                  >
                    <Image
                      src={offer.imageSrc}
                      alt={offer.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute right-3 top-3 sm:right-4 sm:top-4 rounded-2xl bg-ink/90 text-surface px-3.5 py-2 backdrop-blur-sm border border-surface/15 shadow-lg transition-transform duration-300 ease-in-out group-hover:scale-105">
                      <p className="font-mono text-sm sm:text-base font-bold leading-none">
                        {offer.discountLabel}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-surface/70 mt-1">
                        Auto-applied
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Controls: Working Dots + Working Prev/Next Buttons (NO Pause Button!) */}
        <div className="relative z-30 flex items-center justify-between gap-4 border-t border-surface/12 px-6 py-3.5 sm:px-10 lg:px-12">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Offer slides"
          >
            {offers.map((offer, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={offer.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show offer ${idx + 1}: ${offer.title}`}
                  onClick={handleDotClick(idx)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-500 ease-in-out cursor-pointer",
                    selected
                      ? "w-9 bg-surface"
                      : "w-2.5 bg-surface/35 hover:bg-surface/70"
                  )}
                />
              );
            })}
            <span className="ml-2 hidden sm:inline font-mono text-[11px] text-surface/70">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(offers.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevClick}
              aria-label="Previous offer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-surface/25 bg-surface/15 text-surface hover:bg-surface/25 active:scale-95 transition-all duration-300 ease-in-out cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={handleNextClick}
              aria-label="Next offer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-surface/25 bg-surface/15 text-surface hover:bg-surface/25 active:scale-95 transition-all duration-300 ease-in-out cursor-pointer"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
