"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { STOREFRONT_CONSTANTS } from "@/constants";
import { useCart } from "@/hooks/useCart";
import { formatPrice, getProductUrl } from "@/utils/pricing";

export function CartDrawer() {
  const {
    items,
    count,
    mrpTotal,
    savings,
    totals,
    cartDrawerOpen,
    setQuantity,
    removeItem,
    closeDrawer,
  } = useCart();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartDrawerOpen, closeDrawer]);

  if (!cartDrawerOpen) return null;

  const remainingForFreeShip = Math.max(
    0,
    STOREFRONT_CONSTANTS.FREE_SHIPPING_THRESHOLD - totals.afterDiscount
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full sm:max-w-md flex-col bg-surface shadow-2xl shadow-ink/25">
        <div className="flex h-16 items-center justify-between border-b border-ink/10 px-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="text-base font-bold text-ink">Your Bag</h2>
            <Badge variant="primary" className="font-mono">
              {count}
            </Badge>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-ink/60 hover:bg-ink/5 hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress strip */}
        {items.length > 0 && (
          <div className="border-b border-ink/10 bg-primary/[0.06] px-5 py-2.5 text-xs text-ink/80">
            {remainingForFreeShip === 0 ? (
              <span className="font-semibold text-primary">
                Free express delivery unlocked on your order.
              </span>
            ) : (
              <span>
                Add{" "}
                <span className="font-mono font-bold text-ink">
                  {formatPrice(remainingForFreeShip)}
                </span>{" "}
                more for free express shipping.
              </span>
            )}
          </div>
        )}

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center gap-3 py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/[0.05] text-ink/40">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="text-base font-bold text-ink">Your bag is empty</p>
              <p className="text-sm text-ink/60 max-w-xs">
                Explore live offers — discounts apply automatically with no code needed.
              </p>
              <Link href="/products" onClick={closeDrawer}>
                <Button variant="primary" size="sm" className="mt-2">
                  Browse products
                </Button>
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const { product, quantity, unitPrice, originalUnitPrice } = item;
                const hasDiscount = originalUnitPrice > unitPrice;
                return (
                  <li
                    key={product.id}
                    className="flex gap-3.5 rounded-2xl border border-ink/10 bg-surface p-3"
                  >
                    <Link
                      href={getProductUrl(product.sku)}
                      onClick={closeDrawer}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ink/[0.04]"
                    >
                      <Image
                        src={product.imageSrc}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={getProductUrl(product.sku)}
                            onClick={closeDrawer}
                            className="text-sm font-semibold text-ink hover:text-primary leading-snug line-clamp-2 transition-colors"
                          >
                            {product.name}
                          </Link>
                          <p className="text-[11px] font-mono text-ink/45 mt-0.5">
                            SKU: {product.sku}
                          </p>
                          {item.appliedOfferLabel && (
                            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                              <Sparkles className="h-2.5 w-2.5" />
                              {item.appliedOfferLabel}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-ink/40 hover:text-ink cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-lg border border-ink/15">
                          <button
                            type="button"
                            onClick={() => setQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-ink/70 hover:bg-ink/5 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-mono font-semibold text-ink">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-ink/70 hover:bg-ink/5 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-bold font-mono text-ink">
                            {formatPrice(unitPrice * quantity)}
                          </p>
                          {hasDiscount && (
                            <p className="text-[11px] font-mono text-ink/45 line-through">
                              {formatPrice(originalUnitPrice * quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Summary footer — automatic savings, zero coupon input */}
        {items.length > 0 && (
          <div className="border-t border-ink/10 bg-surface px-5 py-4 space-y-4 safe-pb">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink/65">
                <span>Total MRP</span>
                <span className="font-mono">{formatPrice(mrpTotal)}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-primary font-semibold">
                  <span>Auto-applied offer savings</span>
                  <span className="font-mono">−{formatPrice(savings)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink/65">
                <span>Express shipping</span>
                <span className="font-mono">
                  {totals.shipping === 0
                    ? "FREE"
                    : formatPrice(totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-ink/10 text-base font-bold text-ink">
                <span>Total Payable</span>
                <span className="font-mono">{formatPrice(totals.total)}</span>
              </div>
            </div>

            <Button fullWidth size="lg" onClick={closeDrawer}>
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
