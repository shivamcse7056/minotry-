"use client";

import { useCallback, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToast, dismissToast } from "@/store/slices/ui.slice";
import { selectToasts } from "@/store/selectors/ui.selectors";
import type { ToastItem } from "@/types/auth.types";

export function useToast() {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector(selectToasts);

  const showToast = useCallback(
    (toast: Omit<ToastItem, "id">) => {
      dispatch(addToast(toast));
    },
    [dispatch]
  );

  const removeToast = useCallback(
    (id: string) => {
      dispatch(dismissToast(id));
    },
    [dispatch]
  );

  return useMemo(
    () => ({ toasts, showToast, removeToast }),
    [toasts, showToast, removeToast]
  );
}
