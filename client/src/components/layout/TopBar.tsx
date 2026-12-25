"use client";

import React from "react";
import { TokenStatusIndicator } from "@/components/sessions/TokenStatusIndicator";
import { Badge } from "@/components/ui";
import { ROLE_LABELS } from "@/constants";
import { useAuth } from "@/hooks/useAuth";

export const TopBar = React.memo(function TopBar() {
  const { user } = useAuth();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4 mb-6">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink/50">
          Workspace
        </span>
        <span className="text-ink/25">/</span>
        <span className="text-sm font-semibold text-ink truncate">
          {user?.name ?? "Account"}
        </span>
        {user && <Badge variant="primary">{ROLE_LABELS[user.role]}</Badge>}
      </div>

      <TokenStatusIndicator />
    </div>
  );
});
