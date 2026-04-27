import { Router } from "express";

import { FeeController } from "./fee.controller";
import { validateDto } from "../../middlewares/validateDto";

import { CreateFeeStructureDto } from "./dto/create-fee-structure.dto";
import { AssignFeeDto } from "./dto/assign-fee.dto";
import { PayFeeDto } from "./dto/pay-fee.dto";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller =
  new FeeController();

router.post(
  "/structure",
  validateDto(
    CreateFeeStructureDto
  ),
  controller.createFeeStructure
);
router.get(
  "/eligible-students",
  authMiddleware,
  controller.getEligibleStudents
);
router.get(
  "/my-fees",
  authMiddleware,
  controller.getMyFees
);
router.post(
  "/assign",
  validateDto(AssignFeeDto),
  controller.assignFees
);

router.patch(
  "/pay/:id",
  authMiddleware,
  validateDto(PayFeeDto),
  controller.payFee
);
router.get(
  "/student-fees/:id",
  authMiddleware,
  controller.getStudentFeeById
);

router.get(
  "/student-fees",
  authMiddleware,
  controller.getStudentFees
);


export default router;