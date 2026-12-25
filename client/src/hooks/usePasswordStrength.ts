"use client";

import { useMemo } from "react";
import { VALIDATION_RULES } from "@/constants";

export interface PasswordStrengthResult {
  score: number; // 0..4
  label: string;
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
  };
}

export function usePasswordStrength(password: string): PasswordStrengthResult {
  return useMemo(() => {
    const checks = {
      length: password.length >= VALIDATION_RULES.PASSWORD_MIN,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
    };

    const score = Object.values(checks).filter(Boolean).length;
    const labelIndex = Math.max(0, Math.min(score - 1, 3));
    const label =
      password.length === 0
        ? ""
        : VALIDATION_RULES.PASSWORD_STRENGTH_LABELS[labelIndex];

    return { score, label, checks };
  }, [password]);
}
