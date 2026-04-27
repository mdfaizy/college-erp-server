import { Router } from "express";
import { SemesterController } from "./semester.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
const router = Router();
const controller = new SemesterController();

router.post("/create", authMiddleware, controller.create);
router.get("/", authMiddleware,controller.getAll);

export default router;