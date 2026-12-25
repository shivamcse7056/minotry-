"use client";

import { useCallback, useMemo } from "react";
import { STORE_CONSTANTS } from "@/constants";
import { useToggleWishlistMutation } from "@/queries/user.queries";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToCart,
  clearCart,
  removeFromCart,
  setCartDrawerOpen,
  updateCartQuantity,
} from "@/store/slices/cart.slice";
import { addToast, openModal } from "@/store/slices/ui.slice";
import { selectIsAuthenticated } from "@/store/selectors/auth.selectors";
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
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const toggleWishlistMutation = useToggleWishlistMutation();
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
      if (!isAuthenticated) {
        dispatch(openModal(STORE_CONSTANTS.MODAL_IDS.AUTH_REQUIRED));
        return;
      }
      const removing = wishlistSet.has(product.id);
      toggleWishlistMutation.mutate({ product, removing });
    },
    [dispatch, isAuthenticated, wishlistSet, toggleWishlistMutation]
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
