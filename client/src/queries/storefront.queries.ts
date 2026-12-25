"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { HERO_OFFERS } from "@/data/offers.data";
import { CATEGORIES, PRODUCTS } from "@/data/products.data";
import { useAppDispatch } from "@/store/hooks";
import { setNewsletterSubscribed } from "@/store/slices/cart.slice";
import { addToast } from "@/store/slices/ui.slice";

/**
 * Storefront React Query hooks backed by typed seed catalog data.
 * Ready to swap fetchers to `/api/v1/offers` and `/api/v1/products` when DB is live.
 */
export function useOffersQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.STOREFRONT.OFFERS(),
    queryFn: async () => HERO_OFFERS,
    initialData: HERO_OFFERS,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCategoriesQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.STOREFRONT.CATEGORIES(),
    queryFn: async () => CATEGORIES,
    initialData: CATEGORIES,
    staleTime: 10 * 60 * 1000,
  });
}

export function useProductsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.STOREFRONT.PRODUCTS(),
    queryFn: async () => PRODUCTS,
    initialData: PRODUCTS,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Optimistic newsletter signup:
 * Instantly confirms subscription in Redux & rolls back cleanly on error.
 */
export function useNewsletterMutation() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (email: string) => {
      await new Promise((resolve) => setTimeout(resolve, 250));
      return { email };
    },
    onMutate: (email) => {
      dispatch(setNewsletterSubscribed(email));
      return { email };
    },
    onError: () => {
      dispatch(setNewsletterSubscribed(null));
      dispatch(
        addToast({
          title: "Could not subscribe",
          description: "Please try again in a moment.",
          variant: "emphasis",
        })
      );
    },
    onSuccess: ({ email }) => {
      dispatch(
        addToast({
          title: "You're subscribed!",
          description: `Early offer alerts will arrive at ${email}.`,
          variant: "primary",
        })
      );
    },
  });
}
