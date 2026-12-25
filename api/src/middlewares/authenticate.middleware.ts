import type { Request, Response, NextFunction } from "express";
import {
  AUTH_CONSTANTS,
  ERROR_CODES,
  HTTP_STATUS,
  MESSAGES,
  ROLE_PERMISSIONS,
} from "../constants";
import { userRepository } from "../repositories/user.repository";
import { tokenService } from "../services/token.service";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";

export const authenticate = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith(AUTH_CONSTANTS.BEARER_PREFIX)) {
      throw new AppError(
        MESSAGES.UNAUTHORIZED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.TOKEN_MISSING
      );
    }

    const token = header.slice(AUTH_CONSTANTS.BEARER_PREFIX.length).trim();
    if (!token) {
      throw new AppError(
        MESSAGES.UNAUTHORIZED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.TOKEN_MISSING
      );
    }

    const payload = tokenService.verifyAccessToken(token);
    const user = await userRepository.findById(payload.sub);

    if (!user || !user.isActive) {
      throw new AppError(
        MESSAGES.ACCOUNT_DISABLED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.ACCOUNT_DISABLED
      );
    }

    if (user.passwordChangedAt && payload.iat) {
      const changedAtSeconds = Math.floor(user.passwordChangedAt.getTime() / 1000);
      if (payload.iat < changedAtSeconds) {
        throw new AppError(
          MESSAGES.PASSWORD_CHANGED,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.PASSWORD_CHANGED
        );
      }
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: ROLE_PERMISSIONS[user.role],
    };

    next();
  }
);
