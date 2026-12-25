"use client";

import React, { useCallback, useState } from "react";
import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui";
import { useCart } from "@/hooks/useCart";
import { useAppDispatch } from "@/store/hooks";
import { addToast } from "@/store/slices/ui.slice";
import type { AppliedOfferInfo, Product } from "@/types/storefront.types";
import { cn } from "@/utils/cn";
import {
  buildWhatsAppShareUrl,
  getAbsoluteProductUrl,
  shareProductLink,
} from "@/utils/share";

export const ProductActions = React.memo(function ProductActions({
  product,
  appliedOffer,
}: {
  product: Product;
  appliedOffer: AppliedOfferInfo | null;
}) {
  const dispatch = useAppDispatch();
  const { wishlistSet, addItem, buyNow, toggleSaved } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlistSet.has(product.id);
  const outOfStock = product.stock <= 0;

  const decrement = useCallback(() => {
    setQuantity((prev) => Math.max(1, prev - 1));
  }, []);

  const increment = useCallback(() => {
    setQuantity((prev) => Math.min(product.stock, prev + 1));
  }, [product.stock]);

  const handleAddToCart = useCallback(() => {
    addItem(product, quantity, appliedOffer);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }, [addItem, product, quantity, appliedOffer]);

  const handleBuyNow = useCallback(() => {
    buyNow(product, quantity, appliedOffer);
  }, [buyNow, product, quantity, appliedOffer]);

  const handleShare = useCallback(async () => {
    const url = getAbsoluteProductUrl(product.sku, appliedOffer?.offerId);
    const result = await shareProductLink({
      title: product.name,
      text: `${product.name} on Mintory`,
      url,
    });

    if (result === "copied") {
      dispatch(
        addToast({
          title: "Product link copied",
          description: `Ready to share ${product.name}.`,
          variant: "primary",
        })
      );
    } else if (result === "failed") {
      dispatch(
        addToast({
          title: "Could not share link",
          description: "Copy the URL directly from your address bar.",
          variant: "neutral",
        })
      );
    }
  }, [product.name, product.sku, appliedOffer?.offerId, dispatch]);

  const handleWhatsAppShare = useCallback(() => {
    const url = getAbsoluteProductUrl(product.sku, appliedOffer?.offerId);
    const waUrl = buildWhatsAppShareUrl(product, url, appliedOffer);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }, [product, appliedOffer]);

  const handleWishlist = useCallback(() => {
    toggleSaved(product);
  }, [toggleSaved, product]);

  return (
    <div className="space-y-4">
      {/* Quantity & Wishlist Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            Quantity
          </span>
          <div className="relative z-10 inline-flex items-center rounded-xl border border-ink/15 bg-surface">
            <button
              type="button"
              onClick={decrement}
              disabled={quantity <= 1 || outOfStock}
              aria-label="Decrease quantity"
              className="flex h-10 w-10 items-center justify-center rounded-l-xl text-ink/75 hover:bg-ink/5 disabled:opacity-40 transition-colors duration-200 ease-in-out cursor-pointer pointer-events-auto"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span
              aria-live="polite"
              className="w-10 text-center font-mono text-sm font-bold text-ink select-none"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={increment}
              disabled={quantity >= product.stock || outOfStock}
              aria-label="Increase quantity"
              className="flex h-10 w-10 items-center justify-center rounded-r-xl text-ink/75 hover:bg-ink/5 disabled:opacity-40 transition-colors duration-200 ease-in-out cursor-pointer pointer-events-auto"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={isWishlisted}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-300 ease-in-out cursor-pointer",
            isWishlisted
              ? "border-primary bg-primary/10 text-primary"
              : "border-ink/15 bg-surface text-ink/75 hover:border-primary/40 hover:text-primary"
          )}
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          <span>{isWishlisted ? "Saved" : "Save"}</span>
        </button>
      </div>

      {/* Primary Purchase Buttons: Buy Now + Add to Cart */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button
          size="lg"
          variant="primary"
          fullWidth
          disabled={outOfStock}
          onClick={handleBuyNow}
          leftIcon={<Zap className="h-4 w-4" />}
          className="transition-all duration-300 ease-in-out"
        >
          {outOfStock ? "Out of Stock" : "Buy Now"}
        </Button>

        <Button
          size="lg"
          variant={justAdded ? "secondary" : "ink"}
          fullWidth
          disabled={outOfStock}
          onClick={handleAddToCart}
          leftIcon={
            justAdded ? (
              <Check className="h-4 w-4" />
            ) : (
              <ShoppingBag className="h-4 w-4" />
            )
          }
          className="transition-all duration-300 ease-in-out"
        >
          {justAdded ? "Added to Cart" : "Add to Cart"}
        </Button>
      </div>

      {/* Share & Direct WhatsApp Share Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Button
          size="md"
          variant="outline"
          fullWidth
          onClick={handleShare}
          leftIcon={<Share2 className="h-4 w-4" />}
          className="transition-all duration-300 ease-in-out"
        >
          Share Product
        </Button>

        <Button
          size="md"
          variant="secondary"
          fullWidth
          onClick={handleWhatsAppShare}
          leftIcon={<MessageCircle className="h-4 w-4" />}
          className="border border-primary/25 transition-all duration-300 ease-in-out"
        >
          Share on WhatsApp
        </Button>
      </div>
    </div>
  );
});
