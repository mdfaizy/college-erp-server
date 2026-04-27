// import { Router } from "express";
// import { ResultController } from "./result.controller";

// const router = Router();
// const controller =
//   new ResultController();

// router.post(
//   "/create-exam",
//   controller.createExam
// );

// router.post(
//   "/submit",
//   controller.submitResult
// );

// router.get(
//   "/semester/:studentId/:semester",
//   controller.getSemesterResults
// );

// export default router;


import { Router } from "express";
import { ResultController } from "./result.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorizePermissions } from "../../middlewares/permission.middleware";

const router = Router();
const controller =
  new ResultController();

router.post(
  "/create-exam",
  authMiddleware,
  controller.createExam
);

router.post(
  "/submit-result",
  authMiddleware,
  controller.submitResult
);

router.get(
  "/exams/:semester",
  authMiddleware,
  controller.getExamsBySemester
);

router.get(
  "/semester/:studentId/:semester",
  authMiddleware,
  controller.getSemesterResults
);

router.get(
  "/stats/:semester",
  authMiddleware,
  controller.getExamStats
);

router.get(
  "/list",
  authMiddleware,
  controller.getResultList
);

router.get(
  "/my-result/:semester",
  authMiddleware,
  controller.getMyResult
);

export default router;