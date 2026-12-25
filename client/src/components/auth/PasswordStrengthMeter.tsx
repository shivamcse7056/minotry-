"use client";

import React from "react";
import { usePasswordStrength } from "@/hooks/usePasswordStrength";
import { cn } from "@/utils/cn";

export const PasswordStrengthMeter = React.memo(function PasswordStrengthMeter({
  password,
}: {
  password: string;
}) {
  const { score, label, checks } = usePasswordStrength(password);

  if (!password) return null;

  return (
    <div className="space-y-2 pt-1" aria-live="polite">
      <div className="flex items-center justify-between gap-2">
        <div className="grid flex-1 grid-cols-4 gap-1.5">
          {[1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={cn(
                "h-1.5 rounded-full transition-all duration-200",
                score >= level
                  ? level >= 3
                    ? "bg-primary"
                    : "bg-ink/60"
                  : "bg-ink/10"
              )}
            />
          ))}
        </div>
        <span className="text-xs font-semibold text-ink/75 min-w-[46px] text-right">
          {label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-ink/60">
        <span className={cn(checks.length && "text-primary font-medium")}>
          {checks.length ? "✓" : "○"} 8+ characters
        </span>
        <span className={cn(checks.uppercase && "text-primary font-medium")}>
          {checks.uppercase ? "✓" : "○"} Uppercase letter
        </span>
        <span className={cn(checks.lowercase && "text-primary font-medium")}>
          {checks.lowercase ? "✓" : "○"} Lowercase letter
        </span>
        <span className={cn(checks.number && "text-primary font-medium")}>
          {checks.number ? "✓" : "○"} One number
        </span>
      </div>
    </div>
  );
});
