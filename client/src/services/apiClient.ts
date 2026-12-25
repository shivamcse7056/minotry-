import {
  API_CONFIG,
  API_ENDPOINTS,
  AUTH_CLIENT_CONSTANTS,
  UI_MESSAGES,
} from "@/constants";
import {
  ApiRequestError,
  type ApiErrorEnvelope,
  type ApiSuccessEnvelope,
} from "@/types/api.types";
import type { AuthResponseData } from "@/types/auth.types";

export interface AuthBridge {
  getAccessToken: () => string | null;
  onRefreshed: (data: AuthResponseData) => void;
  onRefreshFailed: (reason?: string) => void;
}

let bridge: AuthBridge | null = null;
let refreshPromise: Promise<AuthResponseData | null> | null = null;

export function configureApiAuthBridge(nextBridge: AuthBridge): void {
  bridge = nextBridge;
}

function getExpiryMessage(code: string): string | undefined {
  if (code === AUTH_CLIENT_CONSTANTS.ERROR_CODES.TOKEN_REUSED) {
    return UI_MESSAGES.SESSION_EXPIRY.TOKEN_REUSED;
  }
  if (code === AUTH_CLIENT_CONSTANTS.ERROR_CODES.PASSWORD_CHANGED) {
    return UI_MESSAGES.SESSION_EXPIRY.PASSWORD_CHANGED;
  }
  if (
    code === AUTH_CLIENT_CONSTANTS.ERROR_CODES.REFRESH_EXPIRED ||
    code === AUTH_CLIENT_CONSTANTS.ERROR_CODES.REFRESH_INVALID
  ) {
    return UI_MESSAGES.SESSION_EXPIRY.REFRESH_EXPIRED;
  }
  return undefined;
}

async function rawFetch<T>(
  path: string,
  options: RequestInit & { skipAuth?: boolean } = {}
): Promise<ApiSuccessEnvelope<T>> {
  const { skipAuth = false, headers, ...rest } = options;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT_MS);

  const mergedHeaders = new Headers(headers);
  if (rest.body && !mergedHeaders.has("Content-Type")) {
    mergedHeaders.set("Content-Type", "application/json");
  }

  if (!skipAuth && bridge) {
    const token = bridge.getAccessToken();
    if (token) {
      mergedHeaders.set("Authorization", `Bearer ${token}`);
    }
  }

  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${path}`, {
      ...rest,
      headers: mergedHeaders,
      credentials: "include",
      signal: controller.signal,
    });

    const json = (await response.json().catch(() => null)) as
      | ApiSuccessEnvelope<T>
      | ApiErrorEnvelope
      | null;

    if (!response.ok || !json || !json.success) {
      const errBody = json as ApiErrorEnvelope | null;
      throw new ApiRequestError(
        errBody?.message || UI_MESSAGES.ERRORS.GENERIC,
        response.status,
        errBody?.code || "HTTP_ERROR",
        errBody?.details
      );
    }

    return json;
  } catch (error) {
    if (error instanceof ApiRequestError) throw error;
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiRequestError("Request timed out. Please try again.", 408, "TIMEOUT");
    }
    throw new ApiRequestError(UI_MESSAGES.ERRORS.NETWORK, 0, "NETWORK_ERROR");
  } finally {
    window.clearTimeout(timeout);
  }
}

/**
 * Single-flight refresh lock:
 * If multiple requests receive 401 simultaneously when the 15m access token expires,
 * ONLY ONE POST /auth/refresh request fires; all other requests await it and replay.
 */
export async function performSilentRefresh(): Promise<AuthResponseData | null> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const res = await rawFetch<AuthResponseData>(API_ENDPOINTS.AUTH.REFRESH, {
        method: "POST",
        skipAuth: true,
      });
      bridge?.onRefreshed(res.data);
      return res.data;
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 401) {
        bridge?.onRefreshFailed(getExpiryMessage(error.code));
      } else {
        bridge?.onRefreshFailed(undefined);
      }
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { skipAuth?: boolean; _retried?: boolean } = {}
): Promise<ApiSuccessEnvelope<T>> {
  try {
    return await rawFetch<T>(path, options);
  } catch (error) {
    const canRetry =
      error instanceof ApiRequestError &&
      error.status === 401 &&
      !options.skipAuth &&
      !options._retried &&
      path !== API_ENDPOINTS.AUTH.REFRESH &&
      (error.code === AUTH_CLIENT_CONSTANTS.ERROR_CODES.TOKEN_EXPIRED ||
        error.code === AUTH_CLIENT_CONSTANTS.ERROR_CODES.TOKEN_MISSING);

    if (!canRetry) throw error;

    const refreshed = await performSilentRefresh();
    if (!refreshed) throw error;

    return apiRequest<T>(path, { ...options, _retried: true });
  }
}
