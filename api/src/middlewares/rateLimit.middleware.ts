import rateLimit from "express-rate-limit";
import { ERROR_CODES, HTTP_STATUS, MESSAGES, RATE_LIMITS } from "../constants";

function createLimiter(max: number) {
  return rateLimit({
    windowMs: RATE_LIMITS.WINDOW_MS,
    max,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(HTTP_STATUS.TOO_MANY_REQUESTS).json({
        success: false,
        message: MESSAGES.RATE_LIMITED,
        code: ERROR_CODES.RATE_LIMITED,
      });
    },
  });
}

export const globalRateLimiter = createLimiter(RATE_LIMITS.GLOBAL_MAX);
export const loginRateLimiter = createLimiter(RATE_LIMITS.LOGIN_MAX);
export const registerRateLimiter = createLimiter(RATE_LIMITS.REGISTER_MAX);
export const refreshRateLimiter = createLimiter(RATE_LIMITS.REFRESH_MAX);
export const passwordRateLimiter = createLimiter(RATE_LIMITS.PASSWORD_MAX);
