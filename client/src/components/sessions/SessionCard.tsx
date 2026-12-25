"use client";

import React, { useCallback } from "react";
import { Laptop, Smartphone, Trash2 } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import type { ActiveSession } from "@/types/auth.types";
import { formatRelativeTime } from "@/utils/format";

export const SessionCard = React.memo(function SessionCard({
  session,
  onRevoke,
  isRevoking,
}: {
  session: ActiveSession;
  onRevoke: (sessionId: string) => void;
  isRevoking: boolean;
}) {
  const isMobile =
    session.deviceName.includes("iPhone") ||
    session.deviceName.includes("Android") ||
    session.deviceName.includes("iPad");

  const handleRevoke = useCallback(() => {
    onRevoke(session.id);
  }, [onRevoke, session.id]);

  return (
    <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5 min-w-0">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {isMobile ? (
            <Smartphone className="h-5 w-5" />
          ) : (
            <Laptop className="h-5 w-5" />
          )}
        </div>

        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-ink truncate">
              {session.deviceName}
            </p>
            {session.isCurrent && <Badge variant="solid">This device</Badge>}
          </div>
          <p className="text-xs text-ink/60 font-mono">
            IP {session.ipAddress} · Last active{" "}
            {formatRelativeTime(session.lastUsedAt)}
          </p>
          <p className="text-xs text-ink/50">
            Expires {new Date(session.expiresAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {!session.isCurrent && (
        <Button
          variant="outline"
          size="sm"
          isLoading={isRevoking}
          onClick={handleRevoke}
          leftIcon={<Trash2 className="h-3.5 w-3.5" />}
          className="self-start sm:self-center shrink-0"
        >
          Revoke
        </Button>
      )}
    </Card>
  );
});
