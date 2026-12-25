"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { formatCountdown } from "@/utils/format";

export const TokenStatusIndicator = React.memo(function TokenStatusIndicator() {
  const { accessTokenExpiresAt, refreshTokenNow } = useAuth();
  const [countdown, setCountdown] = useState("--:--");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const update = () => setCountdown(formatCountdown(accessTokenExpiresAt));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [accessTokenExpiresAt]);

  const handleManualRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refreshTokenNow();
    } finally {
      setRefreshing(false);
    }
  }, [refreshTokenNow]);

  return (
    <button
      type="button"
      onClick={handleManualRefresh}
      title="Access token remaining lifetime — click to rotate now"
      className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-ink/[0.03] px-3 py-1.5 text-xs font-medium text-ink/75 hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
    >
      <RefreshCw
        className={`h-3.5 w-3.5 text-primary ${refreshing ? "animate-spin" : ""}`}
        aria-hidden="true"
      />
      <span className="hidden sm:inline">Token</span>
      <span className="font-mono font-semibold text-ink">{countdown}</span>
    </button>
  );
});
