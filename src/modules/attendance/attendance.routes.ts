import { Router } from "express";
import { AttendanceController } from "./attendance.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller = new AttendanceController();

router.post("/mark", authMiddleware,controller.mark);
router.get("/student/:studentId", controller.studentReport);
router.get("/defaulters", controller.defaulters);
router.get(
  "/my-attendance",
  controller.myAttendance
);

router.get("/monthly", controller.monthly);

router.get(
  "/subject-wise/:studentId",
  controller.subjectWise
);

router.get("/history", controller.history);
router.patch(
  "/:sessionId",

  controller.update
);

router.get(
  "/session/:id",
        
  controller.getSessionDetails
);

export default router;