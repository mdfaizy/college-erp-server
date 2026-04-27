//     import { Router } from "express";
// import { CollegeController } from "./college.controller";

// const router = Router();
// const controller = new CollegeController();

// router.get("/", controller.getAll);
// router.get("/:id", controller.getById);
// router.put("/:id", controller.update);
// router.delete("/:id", controller.delete);
// router.patch(
//   "/:id/toggle-status",
//   controller.toggleStatus
// );
// export default router;


// modules/college/college.routes.ts

import { Router } from "express";
import { CollegeController } from "./college.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller = new CollegeController();

// router.post("/", authMiddleware,controller.create); // 🔥 important
// router.get("/", authMiddleware,controller.getAll);
// router.get("/:id", authMiddleware,controller.getById);
// router.put("/:id",authMiddleware, controller.update);
// router.delete("/:id",authMiddleware, controller.delete);
// router.patch("/:id/toggle-status",authMiddleware, controller.toggleStatus);

router.post("/", authMiddleware, controller.create.bind(controller));
router.get("/", authMiddleware, controller.getAll.bind(controller));
router.get("/:id", authMiddleware, controller.getById.bind(controller));
router.put("/:id", authMiddleware, controller.update.bind(controller));
router.delete("/:id", authMiddleware, controller.delete.bind(controller));
router.patch("/:id/toggle-status", authMiddleware, controller.toggleStatus.bind(controller));

export default router;