import { Router } from "express";
import { SubjectController } from "./subject.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller =
  new SubjectController();

router.post(
  "/",
  authMiddleware,
  controller.create
);

router.get(
  "/",
  authMiddleware,
  controller.getAll
);

router.get(
  "/:id",
  authMiddleware,
  controller.getById
);

router.patch(
  "/:id",
  authMiddleware,
  controller.update
);

router.delete(
  "/:id",
  authMiddleware,
  controller.delete
);

export default router;