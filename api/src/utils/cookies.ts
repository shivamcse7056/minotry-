import type { CookieOptions, Response } from "express";
import { AUTH_CONSTANTS } from "../constants";
import { env } from "../config/env.config";

function getBaseCookieOptions(): CookieOptions {
  return {
    secure: env.cookieSecure,
    sameSite: "lax",
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

export function setAuthCookies(res: Response, refreshToken: string): void {
  const base = getBaseCookieOptions();

  res.cookie(AUTH_CONSTANTS.REFRESH_COOKIE_NAME, refreshToken, {
    ...base,
    httpOnly: true,
    path: AUTH_CONSTANTS.REFRESH_COOKIE_PATH,
    maxAge: AUTH_CONSTANTS.REFRESH_TOKEN_TTL_MS,
  });

  // Non-HttpOnly UX flag so Next.js 16 proxy.ts can redirect without reading JWT secrets
  res.cookie(AUTH_CONSTANTS.SESSION_HINT_COOKIE_NAME, "1", {
    ...base,
    httpOnly: false,
    path: "/",
    maxAge: AUTH_CONSTANTS.REFRESH_TOKEN_TTL_MS,
  });
}

export function clearAuthCookies(res: Response): void {
  const base = getBaseCookieOptions();

  res.clearCookie(AUTH_CONSTANTS.REFRESH_COOKIE_NAME, {
    ...base,
    httpOnly: true,
    path: AUTH_CONSTANTS.REFRESH_COOKIE_PATH,
  });

  res.clearCookie(AUTH_CONSTANTS.SESSION_HINT_COOKIE_NAME, {
    ...base,
    httpOnly: false,
    path: "/",
  });
}
