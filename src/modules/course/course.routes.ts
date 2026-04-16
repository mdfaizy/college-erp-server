import { Router } from "express";
import { CourseController } from "./course.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
const router = Router();
const controller = new CourseController();

router.post("/create",authMiddleware,controller.create);
router.get("/", authMiddleware,controller.getAll);

export default router;