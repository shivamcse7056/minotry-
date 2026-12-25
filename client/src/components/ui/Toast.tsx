"use client";

import React, { useEffect } from "react";
import { CheckCircle2, Info, X, AlertCircle } from "lucide-react";
import { STORE_CONSTANTS } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { dismissToast } from "@/store/slices/ui.slice";
import { selectToasts } from "@/store/selectors/ui.selectors";
import type { ToastItem } from "@/types/auth.types";
import { cn } from "@/utils/cn";

const ToastRow = React.memo(function ToastRow({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onDismiss(toast.id);
    }, STORE_CONSTANTS.TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const icon =
    toast.variant === "primary" ? (
      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
    ) : toast.variant === "emphasis" ? (
      <AlertCircle className="h-4 w-4 text-ink shrink-0 mt-0.5" />
    ) : (
      <Info className="h-4 w-4 text-ink/65 shrink-0 mt-0.5" />
    );

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-auto flex items-start gap-3 rounded-2xl border bg-surface px-4 py-3 shadow-lg shadow-ink/10 transition-all",
        toast.variant === "primary" && "border-primary/30",
        toast.variant === "emphasis" && "border-ink/35",
        toast.variant === "neutral" && "border-ink/15"
      )}
    >
      {icon}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink leading-snug">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-xs text-ink/65 leading-relaxed">
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-ink/45 hover:bg-ink/5 hover:text-ink transition-colors cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
});

export function ToastHost() {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(selectToasts);

  const handleDismiss = React.useCallback(
    (id: string) => {
      dispatch(dismissToast(id));
    },
    [dispatch]
  );

  if (toasts.length === 0) return null;

  return (
    <div
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-20 sm:inset-x-auto sm:bottom-5 sm:right-5 z-50 flex flex-col gap-2.5 sm:w-[360px]"
    >
      {toasts.map((toast) => (
        <ToastRow key={toast.id} toast={toast} onDismiss={handleDismiss} />
      ))}
    </div>
  );
}
