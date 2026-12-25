import { Router } from "express";
import { API_ROUTES, HTTP_STATUS, MESSAGES } from "../constants";
import { sendSuccess } from "../utils/apiResponse";
import { authRoutes } from "./auth.routes";
import { sessionRoutes } from "./session.routes";
import { userRoutes } from "./user.routes";

const router = Router();

router.get(API_ROUTES.HEALTH, (_req, res) => {
  sendSuccess(
    res,
    MESSAGES.HEALTH_OK,
    { status: "ok", timestamp: new Date().toISOString() },
    HTTP_STATUS.OK
  );
});

router.use(API_ROUTES.AUTH.BASE, authRoutes);
router.use(API_ROUTES.SESSIONS.BASE, sessionRoutes);
router.use(API_ROUTES.USERS.BASE, userRoutes);

export const apiRouter = router;
