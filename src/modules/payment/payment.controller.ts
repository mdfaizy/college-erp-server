// import {
//   Request,
//   Response,
// } from "express";
// import { PaymentService } from "./payment.service";

// export class PaymentController {
//   private service =
//     new PaymentService();

//   createOrder = async (
//     req: Request,
//     res: Response
//   ) => {
//     const data =
//       await this.service.createOrder(
//         req.body.studentFeeId
//       );

//     res.json({
//       success: true,
//       data,
//     });
//   };

//   verifyPayment = async (
//     req: Request,
//     res: Response
//   ) => {
//     const data =
//       await this.service.verifyPayment(
//         req.body
//       );

//     res.json({
//       success: true,
//       data,
//     });
//   };

// getReceipt = async (req: Request, res: Response) => {
//   try {
//     const orderId = req.params.orderId as string;
// console.log("ORDER ID FROM API:", orderId);
//     const data = await this.service.getReceipt(orderId);

//     res.json({
//       success: true,
//       data,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// }

import { Response } from "express";
import { PaymentService } from "./payment.service";
import { AuthRequest } from "../../types/authRequest";

export class PaymentController {
  private service = new PaymentService();

  createOrder = async (req: AuthRequest, res: Response) => {
    const data = await this.service.createOrder(
      req.body.studentFeeId,
      req.user // 🔥 FIX
    );

    res.json({ success: true, data });
  };

  verifyPayment = async (req: AuthRequest, res: Response) => {
    const data = await this.service.verifyPayment(
      req.body,
      req.user // 🔥 FIX
    );

    res.json({ success: true, data });
  };

  getReceipt = async (req: AuthRequest, res: Response) => {
  try {
    const orderId = Array.isArray(req.params.orderId)
      ? req.params.orderId[0]
      : req.params.orderId;
console.log("ORDER ID:", req.params.orderId);
    const data = await this.service.getReceipt(
      orderId,
      req.user
    );

    res.json({
      success: true,
      data,
    });

  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
}