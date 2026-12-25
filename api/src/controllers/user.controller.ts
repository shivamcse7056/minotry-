import type { Request, Response } from "express";
import { AUTH_CONSTANTS, HTTP_STATUS, MESSAGES } from "../constants";
import { userService } from "../services/user.service";
import type {
  AddWishlistInput,
  ChangePasswordInput,
  UpdateProfileInput,
  UpdateRoleInput,
} from "../validators/user.validator";
import { sendSuccess } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";

export const userController = {
  updateProfile: asyncHandler(async (req: Request, res: Response) => {
    const { name } = req.body as UpdateProfileInput;
    const user = await userService.updateProfile(req.user!.id, name);
    sendSuccess(res, MESSAGES.PROFILE_UPDATED, { user }, HTTP_STATUS.OK);
  }),

  changePassword: asyncHandler(async (req: Request, res: Response) => {
    const { currentPassword, newPassword } = req.body as ChangePasswordInput;
    const currentRefreshToken = req.cookies?.[AUTH_CONSTANTS.REFRESH_COOKIE_NAME] as
      | string
      | undefined;

    await userService.changePassword(
      req.user!.id,
      currentPassword,
      newPassword,
      currentRefreshToken
    );
    sendSuccess(res, MESSAGES.PASSWORD_UPDATED, null, HTTP_STATUS.OK);
  }),

  list: asyncHandler(async (_req: Request, res: Response) => {
    const users = await userService.listUsers();
    sendSuccess(res, MESSAGES.USERS_FETCHED, { users }, HTTP_STATUS.OK);
  }),

  updateRole: asyncHandler(async (req: Request, res: Response) => {
    const targetUserId = String(req.params.id);
    const { role } = req.body as UpdateRoleInput;
    const user = await userService.updateRole(req.user!.id, targetUserId, role);
    sendSuccess(res, MESSAGES.ROLE_UPDATED, { user }, HTTP_STATUS.OK);
  }),

  getWishlist: asyncHandler(async (req: Request, res: Response) => {
    const wishlist = await userService.getWishlist(req.user!.id);
    sendSuccess(res, MESSAGES.WISHLIST_FETCHED, { wishlist }, HTTP_STATUS.OK);
  }),

  addToWishlist: asyncHandler(async (req: Request, res: Response) => {
    const { productId } = req.body as AddWishlistInput;
    const wishlist = await userService.addToWishlist(req.user!.id, productId);
    sendSuccess(res, MESSAGES.WISHLIST_ADDED, { wishlist }, HTTP_STATUS.OK);
  }),

  removeFromWishlist: asyncHandler(async (req: Request, res: Response) => {
    const productId = String(req.params.productId);
    const wishlist = await userService.removeFromWishlist(req.user!.id, productId);
    sendSuccess(res, MESSAGES.WISHLIST_REMOVED, { wishlist }, HTTP_STATUS.OK);
  }),
};
