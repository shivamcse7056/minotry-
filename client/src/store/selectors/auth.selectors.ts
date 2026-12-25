import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../index";
import { getUserInitials } from "@/utils/format";

export const selectAuthState = (state: RootState) => state.auth;
export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export const selectTokenExpiresAt = (state: RootState) =>
  state.auth.accessTokenExpiresAt;
export const selectAuthStatus = (state: RootState) => state.auth.status;
export const selectExpiryReason = (state: RootState) => state.auth.expiryReason;

export const selectIsAuthenticated = createSelector(
  [selectAuthStatus, selectAccessToken],
  (status, token) => status === "authenticated" && Boolean(token)
);

export const selectUserRole = createSelector(
  [selectCurrentUser],
  (user) => user?.role ?? null
);

export const selectUserPermissions = createSelector(
  [selectCurrentUser],
  (user) => user?.permissions ?? []
);

export const selectUserInitials = createSelector(
  [selectCurrentUser],
  (user) => getUserInitials(user?.name)
);
