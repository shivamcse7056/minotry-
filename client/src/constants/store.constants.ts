export const STORE_CONSTANTS = {
  SLICE_NAMES: {
    AUTH: "auth",
    UI: "ui",
    CART: "cart",
  },
  TOAST_DURATION_MS: 4200,
  MAX_TOASTS: 4,
  MODAL_IDS: {
    LOGOUT_ALL: "logout_all",
    REVOKE_SESSION: "revoke_session",
    AUTH_REQUIRED: "auth_required",
  },
} as const;
