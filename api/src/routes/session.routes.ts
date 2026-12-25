import { Router } from "express";
import { API_ROUTES } from "../constants";
import { sessionController } from "../controllers/session.controller";
import { authenticate } from "../middlewares/authenticate.middleware";
import { validate } from "../middlewares/validate.middleware";
import { sessionIdParamSchema } from "../validators/user.validator";

const router = Router();

router.use(authenticate);

router.get("/", sessionController.list);
router.delete(
  API_ROUTES.SESSIONS.BY_ID,
  validate(sessionIdParamSchema),
  sessionController.revoke
);

export const sessionRoutes = router;
