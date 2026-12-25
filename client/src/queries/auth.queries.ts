"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { authService } from "@/services/auth.service";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearAuth, setCredentials } from "@/store/slices/auth.slice";
import { addToast } from "@/store/slices/ui.slice";
import { selectIsAuthenticated } from "@/store/selectors/auth.selectors";
import type { LoginPayload, RegisterPayload } from "@/types/auth.types";
import { extractErrorMessage } from "@/utils/error";

export function useCurrentUserQuery() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return useQuery({
    queryKey: QUERY_KEYS.AUTH.ME(),
    queryFn: () => authService.getMe(),
    enabled: isAuthenticated,
    staleTime: 2 * 60 * 1000,
  });
}

export function useLoginMutation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      queryClient.setQueryData(QUERY_KEYS.AUTH.ME(), data.user);
      dispatch(
        addToast({
          title: `Welcome back, ${data.user.name.split(" ")[0]}`,
          description: "Your 15-minute access token and 15-day session are active.",
          variant: "primary",
        })
      );
    },
  });
}

export function useRegisterMutation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      queryClient.setQueryData(QUERY_KEYS.AUTH.ME(), data.user);
      dispatch(
        addToast({
          title: "Account created",
          description: "Welcome to Mintory Inventory Management.",
          variant: "primary",
        })
      );
    },
  });
}

export function useLogoutMutation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    // Optimistically clear client state immediately for zero-lag sign out
    onMutate: async () => {
      await queryClient.cancelQueries();
      dispatch(clearAuth());
      queryClient.clear();
    },
    onSuccess: () => {
      dispatch(
        addToast({
          title: "Signed out",
          description: "Your session has been revoked safely.",
          variant: "neutral",
        })
      );
    },
    onError: (error) => {
      dispatch(
        addToast({
          title: "Signed out locally",
          description: extractErrorMessage(error),
          variant: "neutral",
        })
      );
    },
  });
}

export function useLogoutAllMutation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logoutAll(),
    onSuccess: () => {
      dispatch(clearAuth());
      queryClient.clear();
      dispatch(
        addToast({
          title: "All devices signed out",
          description: "Every active refresh token has been revoked.",
          variant: "primary",
        })
      );
    },
    onError: (error) => {
      dispatch(
        addToast({
          title: "Could not sign out all devices",
          description: extractErrorMessage(error),
          variant: "emphasis",
        })
      );
    },
  });
}
