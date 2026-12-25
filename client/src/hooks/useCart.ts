"use client";

import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToCart,
  clearCart,
  removeFromCart,
  setCartDrawerOpen,
  toggleWishlist,
  updateCartQuantity,
} from "@/store/slices/cart.slice";
import { addToast } from "@/store/slices/ui.slice";
import {
  selectCartCount,
  selectCartDrawerOpen,
  selectCartItems,
  selectCartMrpTotal,
  selectCartSavings,
  selectCartSubtotal,
  selectCartTotal,
  selectWishlistCount,
  selectWishlistIds,
} from "@/store/selectors/cart.selectors";
import type { AppliedOfferInfo, Product } from "@/types/storefront.types";

export function useCart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const wishlistIds = useAppSelector(selectWishlistIds);
  const cartDrawerOpen = useAppSelector(selectCartDrawerOpen);
  const count = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const mrpTotal = useAppSelector(selectCartMrpTotal);
  const subtotal = useAppSelector(selectCartSubtotal);
  const savings = useAppSelector(selectCartSavings);
  const totals = useAppSelector(selectCartTotal);

  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);

  const addItem = useCallback(
    (
      product: Product,
      quantity = 1,
      appliedOffer?: AppliedOfferInfo | null
    ) => {
      dispatch(addToCart({ product, quantity, appliedOffer }));
      dispatch(
        addToast({
          title: "Added to bag",
          description: appliedOffer
            ? `${product.name} — ${appliedOffer.discountPercent}% offer auto-applied`
            : product.name,
          variant: "primary",
        })
      );
    },
    [dispatch]
  );

  const buyNow = useCallback(
    (
      product: Product,
      quantity = 1,
      appliedOffer?: AppliedOfferInfo | null
    ) => {
      dispatch(addToCart({ product, quantity, appliedOffer }));
      dispatch(setCartDrawerOpen(true));
    },
    [dispatch]
  );

  const removeItem = useCallback(
    (productId: string) => dispatch(removeFromCart(productId)),
    [dispatch]
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) =>
      dispatch(updateCartQuantity({ productId, quantity })),
    [dispatch]
  );

  const clear = useCallback(() => dispatch(clearCart()), [dispatch]);

  const toggleSaved = useCallback(
    (product: Product) => {
      const removing = wishlistSet.has(product.id);
      dispatch(toggleWishlist(product.id));
      dispatch(
        addToast({
          title: removing ? "Removed from wishlist" : "Saved to wishlist",
          description: product.name,
          variant: removing ? "neutral" : "primary",
        })
      );
    },
    [dispatch, wishlistSet]
  );

  const openDrawer = useCallback(
    () => dispatch(setCartDrawerOpen(true)),
    [dispatch]
  );

  const closeDrawer = useCallback(
    () => dispatch(setCartDrawerOpen(false)),
    [dispatch]
  );

  return useMemo(
    () => ({
      items,
      wishlistIds,
      wishlistSet,
      cartDrawerOpen,
      count,
      wishlistCount,
      mrpTotal,
      subtotal,
      savings,
      totals,
      addItem,
      buyNow,
      removeItem,
      setQuantity,
      clear,
      toggleSaved,
      openDrawer,
      closeDrawer,
    }),
    [
      items,
      wishlistIds,
      wishlistSet,
      cartDrawerOpen,
      count,
      wishlistCount,
      mrpTotal,
      subtotal,
      savings,
      totals,
      addItem,
      buyNow,
      removeItem,
      setQuantity,
      clear,
      toggleSaved,
      openDrawer,
      closeDrawer,
    ]
  );
}
