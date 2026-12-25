"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AUTH_CLIENT_CONSTANTS, QUERY_KEYS } from "@/constants";
import {
  configureApiAuthBridge,
  performSilentRefresh,
} from "@/services/apiClient";
import { useAppSelector, useAppStore } from "@/store/hooks";
import {
  clearAuth,
  setBootstrapping,
  setCredentials,
} from "@/store/slices/auth.slice";
import { setWishlistIds } from "@/store/slices/cart.slice";
import {
  selectCurrentUser,
  selectTokenExpiresAt,
} from "@/store/selectors/auth.selectors";

function hasSessionHintCookie(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((part) =>
      part.trim().startsWith(`${AUTH_CLIENT_CONSTANTS.SESSION_HINT_COOKIE}=1`)
    );
}

/**
 * Wires the API client to Redux (no circular imports), hydrates the in-memory
 * 15m access token via HttpOnly 15d refresh cookie on mount, and schedules
 * proactive silent refresh 1 minute before expiry.
 */
export function AuthBootstrap({ children }: { children: React.ReactNode }) {
  const store = useAppStore();
  const queryClient = useQueryClient();
  const currentUser = useAppSelector(selectCurrentUser);
  const accessTokenExpiresAt = useAppSelector(selectTokenExpiresAt);
  const bootstrappedRef = useRef(false);

  // Keep Redux wishlist in sync with the authenticated user profile
  useEffect(() => {
    if (currentUser) {
      if (Array.isArray(currentUser.wishlist)) {
        store.dispatch(setWishlistIds(currentUser.wishlist));
      }
    } else {
      store.dispatch(setWishlistIds([]));
    }
  }, [currentUser?.id, store]); // eslint-disable-line react-hooks/exhaustive-deps

  // 1. Register apiClient <-> Redux bridge once
  useEffect(() => {
    configureApiAuthBridge({
      getAccessToken: () => store.getState().auth.accessToken,
      onRefreshed: (data) => {
        store.dispatch(setCredentials(data));
        store.dispatch(setWishlistIds(data.user.wishlist ?? []));
        queryClient.setQueryData(QUERY_KEYS.AUTH.ME(), data.user);
      },
      onRefreshFailed: (reason) => {
        store.dispatch(clearAuth({ reason: reason ?? null }));
        store.dispatch(setWishlistIds([]));
        queryClient.clear();
      },
    });
  }, [store, queryClient]);

  // 2. Hydrate session on initial load using the 15-day HttpOnly refresh cookie
  useEffect(() => {
    if (bootstrappedRef.current) return;
    bootstrappedRef.current = true;

    if (!hasSessionHintCookie()) {
      store.dispatch(clearAuth());
      return;
    }

    store.dispatch(setBootstrapping());
    void performSilentRefresh();
  }, [store]);

  // 3. Proactive background refresh 60s before the 15m access token expires
  useEffect(() => {
    if (!accessTokenExpiresAt) return;

    const refreshAt =
      accessTokenExpiresAt - AUTH_CLIENT_CONSTANTS.PROACTIVE_REFRESH_BUFFER_MS;
    const delay = Math.max(1000, refreshAt - Date.now());

    const timer = window.setTimeout(() => {
      void performSilentRefresh();
    }, delay);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        const currentExpiry = store.getState().auth.accessTokenExpiresAt;
        if (
          currentExpiry &&
          currentExpiry - AUTH_CLIENT_CONSTANTS.PROACTIVE_REFRESH_BUFFER_MS <=
            Date.now()
        ) {
          void performSilentRefresh();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [accessTokenExpiresAt, store]);

  return <>{children}</>;
}
