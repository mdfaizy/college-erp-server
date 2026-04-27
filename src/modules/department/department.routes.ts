import { Router } from "express";
import { DepartmentController } from "./department.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
const router = Router();
const controller = new DepartmentController();

router.post("/create",authMiddleware, controller.create);
router.get("/", authMiddleware,controller.getAll);

export default router;