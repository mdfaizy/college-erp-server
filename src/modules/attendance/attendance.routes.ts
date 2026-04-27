import { Router } from "express";
import { AttendanceController } from "./attendance.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller = new AttendanceController();

router.post("/mark", authMiddleware,controller.mark);
router.get("/student/:studentId", authMiddleware,controller.studentReport);
router.get("/defaulters", authMiddleware, controller.defaulters);
router.get(
  "/my-attendance",  authMiddleware,
  controller.myAttendance
);

router.get("/monthly",  authMiddleware, controller.monthly);

router.get(
  "/subject-wise/:studentId",
  controller.subjectWise
);

router.get("/history",authMiddleware  , controller.history);
router.patch(
  "/:sessionId",

  controller.update
);

router.get(
  "/session/:id",
        authMiddleware,
  controller.getSessionDetails
);

export default router;