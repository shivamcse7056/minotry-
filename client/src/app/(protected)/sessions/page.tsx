"use client";

import React, { useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldAlert } from "lucide-react";
import { SessionCard } from "@/components/sessions/SessionCard";
import { Alert, Button, Card, Modal, Skeleton } from "@/components/ui";
import { ROUTES, STORE_CONSTANTS } from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import {
  useRevokeSessionMutation,
  useSessionsQuery,
} from "@/queries/session.queries";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeModal, openModal } from "@/store/slices/ui.slice";
import { selectActiveModal } from "@/store/selectors/ui.selectors";
import { extractErrorMessage } from "@/utils/error";

export default function SessionsPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const activeModal = useAppSelector(selectActiveModal);
  const { logoutAll, isLoggingOutAll } = useAuth();

  const { data: sessions, isLoading, isError, error } = useSessionsQuery();
  const revokeMutation = useRevokeSessionMutation();

  // Keep current device pinned at the top using useMemo
  const sortedSessions = useMemo(() => {
    if (!sessions) return [];
    return [...sessions].sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent));
  }, [sessions]);

  const handleRevoke = useCallback(
    (sessionId: string) => {
      revokeMutation.mutate(sessionId);
    },
    [revokeMutation]
  );

  const handleOpenLogoutAll = useCallback(() => {
    dispatch(openModal(STORE_CONSTANTS.MODAL_IDS.LOGOUT_ALL));
  }, [dispatch]);

  const handleCloseModal = useCallback(() => {
    dispatch(closeModal());
  }, [dispatch]);

  const handleConfirmLogoutAll = useCallback(async () => {
    try {
      await logoutAll();
      dispatch(closeModal());
      router.replace(ROUTES.LOGIN);
    } catch {
      dispatch(closeModal());
    }
  }, [logoutAll, dispatch, router]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Active Sessions
          </h1>
          <p className="text-sm text-ink/65">
            Devices holding a valid 15-day refresh token for your account.
            Revocations update optimistically.
          </p>
        </div>

        <Button
          variant="ink"
          size="sm"
          onClick={handleOpenLogoutAll}
          leftIcon={<LogOut className="h-4 w-4" />}
          className="self-start sm:self-auto"
        >
          Sign out all devices
        </Button>
      </div>

      {isError && (
        <Alert variant="emphasis">{extractErrorMessage(error)}</Alert>
      )}

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : sortedSessions.length === 0 ? (
        <Card subtle className="text-center py-10">
          <p className="text-sm font-medium text-ink/65">
            No active sessions found.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {sortedSessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onRevoke={handleRevoke}
              isRevoking={
                revokeMutation.isPending && revokeMutation.variables === session.id
              }
            />
          ))}
        </div>
      )}

      <Modal
        open={activeModal === STORE_CONSTANTS.MODAL_IDS.LOGOUT_ALL}
        onClose={handleCloseModal}
        title="Sign out from every device?"
        description="This immediately revokes all active 15-day refresh tokens including this browser."
        footer={
          <>
            <Button variant="outline" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button
              variant="ink"
              isLoading={isLoggingOutAll}
              onClick={handleConfirmLogoutAll}
              leftIcon={<ShieldAlert className="h-4 w-4" />}
            >
              Revoke all sessions
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink/70">
          Use this if you suspect a lost device or unauthorized access to your
          inventory workspace.
        </p>
      </Modal>
    </div>
  );
}
