    import { Router } from "express";
    import { UserController } from "./user.controller";
    import { authMiddleware } from "../../middlewares/auth.middleware";

    const router = Router();
    const controller = new UserController();


    router.post("/", authMiddleware, controller.create.bind(controller));
    router.get("/",authMiddleware, controller.getAll.bind(controller));
    router.patch(
  "/:id/toggle-status",
  authMiddleware,
  controller.toggleStatus
);

    export default router;