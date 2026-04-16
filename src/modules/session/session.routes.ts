import { Router } from "express";
import { SessionController } from "./session.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller = new SessionController();

router.post("/create", authMiddleware, controller.create);
router.get("/", controller.getAll);

export default router;