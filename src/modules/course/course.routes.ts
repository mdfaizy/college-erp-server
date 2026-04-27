import { Router } from "express";
import { CourseController } from "./course.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
const router = Router();
const controller = new CourseController();

router.post("/", authMiddleware, controller.create.bind(controller));
router.get("/", authMiddleware, controller.getAll.bind(controller));
router.get("/:id", authMiddleware, controller.getById.bind(controller));
router.put("/:id", authMiddleware, controller.update.bind(controller));
router.patch("/:id/toggle", authMiddleware, controller.toggle.bind(controller));
router.delete("/:id", authMiddleware, controller.delete.bind(controller));

export default router;