import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORE_CONSTANTS } from "@/constants";
import type { AppliedOfferInfo, CartItem, Product } from "@/types/storefront.types";

export interface CartState {
  items: CartItem[];
  wishlistIds: string[];
  searchQuery: string;
  selectedCategory: string;
  cartDrawerOpen: boolean;
  announcementDismissed: boolean;
  newsletterEmail: string | null;
}

const initialState: CartState = {
  items: [],
  wishlistIds: [],
  searchQuery: "",
  selectedCategory: "all",
  cartDrawerOpen: false,
  announcementDismissed: false,
  newsletterEmail: null,
};

const cartSlice = createSlice({
  name: STORE_CONSTANTS.SLICE_NAMES.CART,
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{
        product: Product;
        quantity?: number;
        appliedOffer?: AppliedOfferInfo | null;
      }>
    ) {
      const qty = action.payload.quantity ?? 1;
      const offer = action.payload.appliedOffer;
      const product = action.payload.product;

      const unitPrice = offer ? offer.finalPrice : product.price;
      const originalUnitPrice = offer
        ? offer.originalPrice
        : product.originalPrice && product.originalPrice > product.price
          ? product.originalPrice
          : product.price;

      const existing = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        existing.quantity = Math.min(product.stock, existing.quantity + qty);
        // Always keep the lowest unit price (best auto-applied offer)
        if (unitPrice < existing.unitPrice) {
          existing.unitPrice = unitPrice;
          existing.originalUnitPrice = originalUnitPrice;
          existing.appliedOfferLabel = offer?.label;
          existing.appliedDiscountPercent = offer?.discountPercent;
        }
      } else {
        state.items.push({
          product,
          quantity: Math.min(product.stock, qty),
          unitPrice,
          originalUnitPrice,
          appliedOfferLabel: offer?.label,
          appliedDiscountPercent: offer?.discountPercent,
        });
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload
      );
    },
    updateCartQuantity(
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) {
      const item = state.items.find(
        (entry) => entry.product.id === action.payload.productId
      );
      if (!item) return;
      if (action.payload.quantity <= 0) {
        state.items = state.items.filter(
          (entry) => entry.product.id !== action.payload.productId
        );
      } else {
        item.quantity = Math.min(item.product.stock, action.payload.quantity);
      }
    },
    clearCart(state) {
      state.items = [];
    },
    toggleWishlist(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.wishlistIds.includes(id)) {
        state.wishlistIds = state.wishlistIds.filter((item) => item !== id);
      } else {
        state.wishlistIds.push(id);
      }
    },
    setWishlistIds(state, action: PayloadAction<string[]>) {
      state.wishlistIds = Array.from(new Set(action.payload));
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
    },
    setCartDrawerOpen(state, action: PayloadAction<boolean>) {
      state.cartDrawerOpen = action.payload;
    },
    dismissAnnouncement(state) {
      state.announcementDismissed = true;
    },
    setNewsletterSubscribed(state, action: PayloadAction<string | null>) {
      state.newsletterEmail = action.payload;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  toggleWishlist,
  setWishlistIds,
  setSearchQuery,
  setSelectedCategory,
  setCartDrawerOpen,
  dismissAnnouncement,
  setNewsletterSubscribed,
} = cartSlice.actions;

export const cartReducer = cartSlice.reducer;
