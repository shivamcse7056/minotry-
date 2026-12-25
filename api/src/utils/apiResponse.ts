import type { Response } from "express";
import { HTTP_STATUS } from "../constants";
import type { ApiSuccessResponse } from "../types/api.types";

export function sendSuccess<T>(
  res: Response,
  message: string,
  data: T,
  statusCode: number = HTTP_STATUS.OK,
  meta?: Record<string, unknown>
): Response<ApiSuccessResponse<T>> {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    message,
    data,
    ...(meta ? { meta } : {}),
  };
  return res.status(statusCode).json(payload);
}
