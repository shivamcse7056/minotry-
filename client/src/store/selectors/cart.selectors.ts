import { createSelector } from "@reduxjs/toolkit";
import { STOREFRONT_CONSTANTS } from "@/constants";
import type { RootState } from "../index";

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectWishlistIds = (state: RootState) => state.cart.wishlistIds;
export const selectSearchQuery = (state: RootState) => state.cart.searchQuery;
export const selectSelectedCategory = (state: RootState) =>
  state.cart.selectedCategory;
export const selectCartDrawerOpen = (state: RootState) =>
  state.cart.cartDrawerOpen;
export const selectAnnouncementDismissed = (state: RootState) =>
  state.cart.announcementDismissed;
export const selectNewsletterEmail = (state: RootState) =>
  state.cart.newsletterEmail;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectWishlistCount = createSelector(
  [selectWishlistIds],
  (ids) => ids.length
);

export const selectCartMrpTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.originalUnitPrice * item.quantity, 0)
);

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
);

export const selectCartSavings = createSelector(
  [selectCartMrpTotal, selectCartSubtotal],
  (mrpTotal, subtotal) => Math.max(0, mrpTotal - subtotal)
);

export const selectCartTotal = createSelector([selectCartSubtotal], (subtotal) => {
  const shipping =
    subtotal === 0 ||
    subtotal >= STOREFRONT_CONSTANTS.FREE_SHIPPING_THRESHOLD
      ? 0
      : STOREFRONT_CONSTANTS.FLAT_SHIPPING_FEE;
  return { afterDiscount: subtotal, shipping, total: subtotal + shipping };
});
