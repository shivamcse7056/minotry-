import type { Request, Response } from "express";
import { AUTH_CONSTANTS, HTTP_STATUS, MESSAGES } from "../constants";
import { sessionService } from "../services/session.service";
import { sendSuccess } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

export const sessionController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const rawRefreshToken = req.cookies?.[AUTH_CONSTANTS.REFRESH_COOKIE_NAME] as
      | string
      | undefined;

    const sessions = await sessionService.listActiveSessions(
      req.user!.id,
      rawRefreshToken
    );
    sendSuccess(res, MESSAGES.SESSIONS_FETCHED, { sessions }, HTTP_STATUS.OK);
  }),

  revoke: asyncHandler(async (req: Request, res: Response) => {
    const sessionId = String(req.params.id);
    const result = await sessionService.revokeSession(req.user!.id, sessionId);
    sendSuccess(res, MESSAGES.SESSION_REVOKED, result, HTTP_STATUS.OK);
  }),
};
