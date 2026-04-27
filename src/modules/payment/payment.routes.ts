import { Router } from "express";
import { PaymentController } from "./payment.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();
const controller =
  new PaymentController();

router.post(
  "/create-order",
  authMiddleware,
  controller.createOrder
);

router.post(
  "/verify",
  authMiddleware,
  controller.verifyPayment
);

router.get(
  "/receipt/:orderId",
  authMiddleware, 
  controller.getReceipt
);

export default router;