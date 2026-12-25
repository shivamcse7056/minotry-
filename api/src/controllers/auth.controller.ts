import type { Request, Response } from "express";
import { AUTH_CONSTANTS, HTTP_STATUS, MESSAGES } from "../constants";
import { authService } from "../services/auth.service";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";
import { sendSuccess } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";
import { clearAuthCookies, setAuthCookies } from "../utils/cookies";
import { parseDeviceName } from "../utils/userAgent";

function getRequestMeta(req: Request) {
  return {
    deviceName: parseDeviceName(req.headers["user-agent"]),
    ipAddress: req.ip || req.socket.remoteAddress || "Unknown",
  };
}

export const authController = {
  register: asyncHandler(async (req: Request, res: Response) => {
    const input = req.body as RegisterInput;
    const { auth, refreshToken } = await authService.register(input, getRequestMeta(req));

    setAuthCookies(res, refreshToken);
    sendSuccess(res, MESSAGES.REGISTER_SUCCESS, auth, HTTP_STATUS.CREATED);
  }),

  login: asyncHandler(async (req: Request, res: Response) => {
    const input = req.body as LoginInput;
    const { auth, refreshToken } = await authService.login(input, getRequestMeta(req));

    setAuthCookies(res, refreshToken);
    sendSuccess(res, MESSAGES.LOGIN_SUCCESS, auth, HTTP_STATUS.OK);
  }),

  refresh: asyncHandler(async (req: Request, res: Response) => {
    const rawRefreshToken = req.cookies?.[AUTH_CONSTANTS.REFRESH_COOKIE_NAME] as
      | string
      | undefined;

    try {
      const { auth, refreshToken } = await authService.refresh(
        rawRefreshToken,
        getRequestMeta(req)
      );
      setAuthCookies(res, refreshToken);
      sendSuccess(res, MESSAGES.REFRESH_SUCCESS, auth, HTTP_STATUS.OK);
    } catch (error) {
      clearAuthCookies(res);
      throw error;
    }
  }),

  logout: asyncHandler(async (req: Request, res: Response) => {
    const rawRefreshToken = req.cookies?.[AUTH_CONSTANTS.REFRESH_COOKIE_NAME] as
      | string
      | undefined;

    await authService.logout(rawRefreshToken);
    clearAuthCookies(res);
    sendSuccess(res, MESSAGES.LOGOUT_SUCCESS, null, HTTP_STATUS.OK);
  }),

  logoutAll: asyncHandler(async (req: Request, res: Response) => {
    await authService.logoutAll(req.user!.id);
    clearAuthCookies(res);
    sendSuccess(res, MESSAGES.LOGOUT_ALL_SUCCESS, null, HTTP_STATUS.OK);
  }),

  me: asyncHandler(async (req: Request, res: Response) => {
    const user = await authService.getMe(req.user!.id);
    sendSuccess(res, MESSAGES.ME_SUCCESS, { user }, HTTP_STATUS.OK);
  }),
};
