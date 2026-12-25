import type { Request, Response, NextFunction } from "express";
import {
  ERROR_CODES,
  HTTP_STATUS,
  MESSAGES,
  type Permission,
  type UserRole,
} from "../constants";
import { AppError } from "../utils/AppError";

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(
        new AppError(
          MESSAGES.UNAUTHORIZED,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.UNAUTHORIZED
        )
      );
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(
        new AppError(
          MESSAGES.FORBIDDEN,
          HTTP_STATUS.FORBIDDEN,
          ERROR_CODES.FORBIDDEN
        )
      );
      return;
    }

    next();
  };
}

export function requirePermission(...requiredPermissions: Permission[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(
        new AppError(
          MESSAGES.UNAUTHORIZED,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.UNAUTHORIZED
        )
      );
      return;
    }

    const hasAll = requiredPermissions.every((perm) =>
      req.user!.permissions.includes(perm)
    );

    if (!hasAll) {
      next(
        new AppError(
          MESSAGES.FORBIDDEN,
          HTTP_STATUS.FORBIDDEN,
          ERROR_CODES.FORBIDDEN
        )
      );
      return;
    }

    next();
  };
}
