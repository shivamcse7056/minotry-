import type { Request, Response, NextFunction } from "express";
import { ERROR_CODES, HTTP_STATUS, MESSAGES } from "../constants";
import { env } from "../config/env.config";
import type { ApiErrorResponse } from "../types/api.types";
import { AppError } from "../utils/AppError";

export function errorMiddleware(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    const body: ApiErrorResponse = {
      success: false,
      message: err.message,
      code: err.code,
      ...(err.details ? { details: err.details } : {}),
      ...(req.requestId ? { requestId: req.requestId } : {}),
    };
    res.status(err.statusCode).json(body);
    return;
  }

  console.error(`[error] ${req.method} ${req.originalUrl}:`, err);

  const body: ApiErrorResponse = {
    success: false,
    message: env.isProd ? MESSAGES.INTERNAL_ERROR : err.message || MESSAGES.INTERNAL_ERROR,
    code: ERROR_CODES.INTERNAL_ERROR,
    ...(req.requestId ? { requestId: req.requestId } : {}),
  };

  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(body);
}
