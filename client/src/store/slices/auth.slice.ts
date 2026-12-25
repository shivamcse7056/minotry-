import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORE_CONSTANTS } from "@/constants";
import type { AuthStatus, User } from "@/types/auth.types";

export interface AuthState {
  accessToken: string | null;
  accessTokenExpiresAt: number | null;
  user: User | null;
  status: AuthStatus;
  expiryReason: string | null;
}

const initialState: AuthState = {
  accessToken: null,
  accessTokenExpiresAt: null,
  user: null,
  status: "idle",
  expiryReason: null,
};

const authSlice = createSlice({
  name: STORE_CONSTANTS.SLICE_NAMES.AUTH,
  initialState,
  reducers: {
    setBootstrapping(state) {
      state.status = "bootstrapping";
    },
    setCredentials(
      state,
      action: PayloadAction<{
        accessToken: string;
        accessTokenExpiresAt: number;
        user: User;
      }>
    ) {
      state.accessToken = action.payload.accessToken;
      state.accessTokenExpiresAt = action.payload.accessTokenExpiresAt;
      state.user = {
        ...action.payload.user,
        permissions: [...action.payload.user.permissions],
      };
      state.status = "authenticated";
      state.expiryReason = null;
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = {
        ...action.payload,
        permissions: [...action.payload.permissions],
      };
    },
    clearAuth(state, action: PayloadAction<{ reason?: string | null } | undefined>) {
      state.accessToken = null;
      state.accessTokenExpiresAt = null;
      state.user = null;
      state.status = "unauthenticated";
      state.expiryReason = action.payload?.reason ?? null;
    },
    clearExpiryReason(state) {
      state.expiryReason = null;
    },
  },
});

export const {
  setBootstrapping,
  setCredentials,
  setUser,
  clearAuth,
  clearExpiryReason,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
