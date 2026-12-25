export const VALIDATION_RULES = {
  NAME_MIN: 2,
  NAME_MAX: 80,
  PASSWORD_MIN: 8,
  PASSWORD_MAX: 72,
  PASSWORD_STRENGTH_LABELS: ["Weak", "Fair", "Good", "Strong"] as const,
} as const;
