import { Router } from "express";
import { API_ROUTES, ROLES } from "../constants";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../middlewares/authenticate.middleware";
import { requireRole } from "../middlewares/authorize.middleware";
import { passwordRateLimiter } from "../middlewares/rateLimit.middleware";
import { validate } from "../middlewares/validate.middleware";
import {
  addWishlistSchema,
  changePasswordSchema,
  updateProfileSchema,
  updateRoleSchema,
  wishlistParamSchema,
} from "../validators/user.validator";

const router = Router();

router.use(authenticate);

router.patch(
  API_ROUTES.USERS.ME,
  validate(updateProfileSchema),
  userController.updateProfile
);

router.patch(
  API_ROUTES.USERS.PASSWORD,
  passwordRateLimiter,
  validate(changePasswordSchema),
  userController.changePassword
);

router.get(API_ROUTES.USERS.WISHLIST, userController.getWishlist);

router.post(
  API_ROUTES.USERS.WISHLIST,
  validate(addWishlistSchema),
  userController.addToWishlist
);

router.delete(
  API_ROUTES.USERS.WISHLIST_ITEM,
  validate(wishlistParamSchema),
  userController.removeFromWishlist
);

router.get("/", requireRole(ROLES.ADMIN), userController.list);

router.patch(
  API_ROUTES.USERS.ROLE,
  requireRole(ROLES.ADMIN),
  validate(updateRoleSchema),
  userController.updateRole
);

export const userRoutes = router;
