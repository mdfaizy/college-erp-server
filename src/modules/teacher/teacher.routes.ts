// import { Router } from "express";
// import { TeacherController } from "./teacher.controller";

// const router = Router();
// const controller = new TeacherController();

// router.post("/", controller.create);
// router.get("/", controller.getAll);
// router.get("/:id", controller.getById);
// router.put("/:id", controller.update);
// router.delete("/:id", controller.delete);

// export default router;

import { Router } from "express";
import { TeacherController } from "./teacher.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller = new TeacherController();

router.post(
  "/",
  authMiddleware,
  controller.create.bind(controller)
);

router.get(
  "/",
  authMiddleware,
  controller.getAll.bind(controller)
);

router.get(
  "/:id",
  authMiddleware,
  controller.getById.bind(controller)
);

router.put(
  "/:id",
  authMiddleware,
  controller.update.bind(controller)
);

router.delete(
  "/:id",
  authMiddleware,
  controller.delete.bind(controller)
);

export default router;