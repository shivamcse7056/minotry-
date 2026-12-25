"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface UseCarouselOptions {
  total: number;
  intervalMs: number;
  autoPlay?: boolean;
  paused?: boolean;
}

export function useCarousel({
  total,
  intervalMs,
  autoPlay = true,
  paused = false,
}: UseCarouselOptions) {
  const [rawIndex, setRawIndex] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const safeTotal = Math.max(1, total);
  const activeIndex = ((rawIndex % safeTotal) + safeTotal) % safeTotal;

  const goTo = useCallback(
    (index: number) => {
      setRawIndex(((index % safeTotal) + safeTotal) % safeTotal);
      setInteractionTick((t) => t + 1);
    },
    [safeTotal]
  );

  const next = useCallback(() => {
    setRawIndex((prev) => (prev + 1) % safeTotal);
    setInteractionTick((t) => t + 1);
  }, [safeTotal]);

  const prev = useCallback(() => {
    setRawIndex((prev) => (prev - 1 + safeTotal) % safeTotal);
    setInteractionTick((t) => t + 1);
  }, [safeTotal]);

  const onTouchStart = useCallback((event: React.TouchEvent) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }, []);

  const onTouchEnd = useCallback(
    (event: React.TouchEvent) => {
      if (touchStartXRef.current === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
      const delta = endX - touchStartXRef.current;
      touchStartXRef.current = null;
      if (Math.abs(delta) < 42) return;
      if (delta < 0) next();
      else prev();
    },
    [next, prev]
  );

  useEffect(() => {
    if (!autoPlay || paused || safeTotal <= 1) return;

    const timer = window.setInterval(() => {
      setRawIndex((prev) => (prev + 1) % safeTotal);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [autoPlay, paused, safeTotal, intervalMs, interactionTick]);

  return useMemo(
    () => ({
      activeIndex,
      goTo,
      next,
      prev,
      onTouchStart,
      onTouchEnd,
    }),
    [activeIndex, goTo, next, prev, onTouchStart, onTouchEnd]
  );
}
