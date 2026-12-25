export const AUTH_CONSTANTS = {
  ACCESS_TOKEN_TTL: "15m",
  ACCESS_TOKEN_TTL_MS: 15 * 60 * 1000,
  REFRESH_TOKEN_TTL: "15d",
  REFRESH_TOKEN_TTL_MS: 15 * 24 * 60 * 60 * 1000,
  BCRYPT_SALT_ROUNDS: 12,
  REFRESH_COOKIE_NAME: "mintory_rt",
  SESSION_HINT_COOKIE_NAME: "mintory_logged_in",
  REFRESH_COOKIE_PATH: "/api/v1/auth",
  BEARER_PREFIX: "Bearer ",
  DEFAULT_SIGNUP_ROLE: "staff" as const,
} as const;
