    import { Router } from "express";
import { CollegeController } from "./college.controller";

const router = Router();
const controller = new CollegeController();

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);
router.patch(
  "/:id/toggle-status",
  controller.toggleStatus
);
export default router;