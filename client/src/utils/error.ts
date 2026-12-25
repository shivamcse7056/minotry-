import { UI_MESSAGES } from "@/constants";
import { ApiRequestError } from "@/types/api.types";

export function extractErrorMessage(error: unknown): string {
  if (error instanceof ApiRequestError) {
    if (error.details) {
      const firstField = Object.values(error.details)[0];
      if (firstField && firstField[0]) return firstField[0];
    }
    return error.message || UI_MESSAGES.ERRORS.GENERIC;
  }
  if (error instanceof TypeError && error.message.toLowerCase().includes("fetch")) {
    return UI_MESSAGES.ERRORS.NETWORK;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return UI_MESSAGES.ERRORS.GENERIC;
}
