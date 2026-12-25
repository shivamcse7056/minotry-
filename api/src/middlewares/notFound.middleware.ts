import type { Request, Response, NextFunction } from "express";
import { ERROR_CODES, HTTP_STATUS, MESSAGES } from "../constants";
import { AppError } from "../utils/AppError";

export function notFoundMiddleware(
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  next(
    new AppError(
      MESSAGES.ROUTE_NOT_FOUND,
      HTTP_STATUS.NOT_FOUND,
      ERROR_CODES.NOT_FOUND
    )
  );
}
