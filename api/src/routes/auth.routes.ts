import { Router } from "express";
import { API_ROUTES } from "../constants";
import { authController } from "../controllers/auth.controller";
import { authenticate } from "../middlewares/authenticate.middleware";
import {
  loginRateLimiter,
  refreshRateLimiter,
  registerRateLimiter,
} from "../middlewares/rateLimit.middleware";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../validators/auth.validator";

const router = Router();

router.post(
  API_ROUTES.AUTH.REGISTER,
  registerRateLimiter,
  validate(registerSchema),
  authController.register
);

router.post(
  API_ROUTES.AUTH.LOGIN,
  loginRateLimiter,
  validate(loginSchema),
  authController.login
);

router.post(
  API_ROUTES.AUTH.REFRESH,
  refreshRateLimiter,
  authController.refresh
);

router.post(API_ROUTES.AUTH.LOGOUT, authController.logout);

router.post(API_ROUTES.AUTH.LOGOUT_ALL, authenticate, authController.logoutAll);

router.get(API_ROUTES.AUTH.ME, authenticate, authController.me);

export const authRoutes = router;
