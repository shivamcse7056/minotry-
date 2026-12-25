import type { ErrorCode } from "../constants";

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  code: ErrorCode;
  details?: Record<string, string[]>;
  requestId?: string;
}
