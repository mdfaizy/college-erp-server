import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
const router = Router();
const controller = new AuthController();

router.post("/register",controller.register.bind(controller));
// router.post(
//   "/verify-email",
//   controller.verifyEmailAndSetPassword.bind(controller)
// );
router.post("/login", controller.login.bind(controller));
router.post(
  "/refresh-token",
  controller.refreshToken.bind(controller)
);
router.post(
  "/logout",
  controller.logout.bind(controller)
);
router.post(
  "/forgot-password",
  controller.forgotPassword.bind(controller)
);

router.post(
  "/reset-password",
  controller.resetPassword.bind(controller)
);
router.get(
  "/me",
  authMiddleware,
  controller.me.bind(controller)
);

export default router;
