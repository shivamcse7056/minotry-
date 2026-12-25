/**
 * Mintory Strict 3-Color Design System
 * Every visual token in the app derives from ONLY these 3 base colors
 * using alpha/opacity steps — zero ad-hoc hex colors elsewhere.
 */
export const BASE_COLORS = {
  PRIMARY: "#0F766E", // Mint / Deep Teal — actions, focus rings, brand accents
  SURFACE: "#F8FAFC", // Crisp Canvas — backgrounds, cards, light ink on primary
  INK: "#0F172A",     // Deep Slate — text, borders, subtle tinted surfaces
} as const;

export const COLOR_VARS = {
  PRIMARY: "var(--color-primary)",
  SURFACE: "var(--color-surface)",
  INK: "var(--color-ink)",
} as const;

export type BaseColorKey = keyof typeof BASE_COLORS;
