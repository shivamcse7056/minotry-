"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { sessionService } from "@/services/session.service";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToast } from "@/store/slices/ui.slice";
import { selectIsAuthenticated } from "@/store/selectors/auth.selectors";
import type { ActiveSession } from "@/types/auth.types";
import { extractErrorMessage } from "@/utils/error";

export function useSessionsQuery() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return useQuery({
    queryKey: QUERY_KEYS.SESSIONS.LIST(),
    queryFn: () => sessionService.listSessions(),
    enabled: isAuthenticated,
  });
}

/**
 * Optimistic revoke mutation:
 * Instantly removes the device from UI, rolls back snapshot if the API fails,
 * and revalidates active sessions on settle.
 */
export function useRevokeSessionMutation() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (sessionId: string) => sessionService.revokeSession(sessionId),
    onMutate: async (sessionId) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.SESSIONS.LIST() });

      const previousSessions = queryClient.getQueryData<ActiveSession[]>(
        QUERY_KEYS.SESSIONS.LIST()
      );

      queryClient.setQueryData<ActiveSession[]>(
        QUERY_KEYS.SESSIONS.LIST(),
        (current) => (current ? current.filter((s) => s.id !== sessionId) : [])
      );

      return { previousSessions };
    },
    onError: (error, _sessionId, context) => {
      if (context?.previousSessions) {
        queryClient.setQueryData(
          QUERY_KEYS.SESSIONS.LIST(),
          context.previousSessions
        );
      }
      dispatch(
        addToast({
          title: "Failed to revoke session",
          description: extractErrorMessage(error),
          variant: "emphasis",
        })
      );
    },
    onSuccess: () => {
      dispatch(
        addToast({
          title: "Session revoked",
          description: "That device must sign in again to continue.",
          variant: "primary",
        })
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SESSIONS.ALL });
    },
  });
}
