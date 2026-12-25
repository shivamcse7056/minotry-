"use client";

import { useCallback, useMemo } from "react";
import {
  useLoginMutation,
  useLogoutAllMutation,
  useLogoutMutation,
  useRegisterMutation,
} from "@/queries/auth.queries";
import { performSilentRefresh } from "@/services/apiClient";
import { useAppSelector } from "@/store/hooks";
import {
  selectAccessToken,
  selectAuthStatus,
  selectCurrentUser,
  selectExpiryReason,
  selectIsAuthenticated,
  selectTokenExpiresAt,
  selectUserInitials,
} from "@/store/selectors/auth.selectors";
import type { LoginPayload, RegisterPayload } from "@/types/auth.types";

export function useAuth() {
  const user = useAppSelector(selectCurrentUser);
  const accessToken = useAppSelector(selectAccessToken);
  const accessTokenExpiresAt = useAppSelector(selectTokenExpiresAt);
  const status = useAppSelector(selectAuthStatus);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const expiryReason = useAppSelector(selectExpiryReason);
  const initials = useAppSelector(selectUserInitials);

  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const logoutMutation = useLogoutMutation();
  const logoutAllMutation = useLogoutAllMutation();

  const login = useCallback(
    (payload: LoginPayload) => loginMutation.mutateAsync(payload),
    [loginMutation]
  );

  const register = useCallback(
    (payload: RegisterPayload) => registerMutation.mutateAsync(payload),
    [registerMutation]
  );

  const logout = useCallback(
    () => logoutMutation.mutateAsync(),
    [logoutMutation]
  );

  const logoutAll = useCallback(
    () => logoutAllMutation.mutateAsync(),
    [logoutAllMutation]
  );

  const refreshTokenNow = useCallback(() => performSilentRefresh(), []);

  return useMemo(
    () => ({
      user,
      accessToken,
      accessTokenExpiresAt,
      status,
      isAuthenticated,
      isBootstrapping: status === "idle" || status === "bootstrapping",
      expiryReason,
      initials,
      login,
      register,
      logout,
      logoutAll,
      refreshTokenNow,
      isLoggingIn: loginMutation.isPending,
      isRegistering: registerMutation.isPending,
      isLoggingOut: logoutMutation.isPending,
      isLoggingOutAll: logoutAllMutation.isPending,
    }),
    [
      user,
      accessToken,
      accessTokenExpiresAt,
      status,
      isAuthenticated,
      expiryReason,
      initials,
      login,
      register,
      logout,
      logoutAll,
      refreshTokenNow,
      loginMutation.isPending,
      registerMutation.isPending,
      logoutMutation.isPending,
      logoutAllMutation.isPending,
    ]
  );
}
