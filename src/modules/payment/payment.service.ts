// import { razorpay } from "../../config/razorpay.config";
// import { PaymentRepository } from "./payment.repository";
// import { FeeRepository } from "../fee/fee.repository";
// import crypto from "crypto";

// export class PaymentService {
//   private paymentRepo =
//     new PaymentRepository();

//   private feeRepo =
//     new FeeRepository();

//   // async createOrder(
//   //   studentFeeId: number
//   // ) {
//   //   const fee =
//   //     await this.feeRepo.findStudentFeeById(
//   //       studentFeeId
//   //     );
//   //     console.log("studentFeeId:", studentFeeId);

//   //   if (!fee)
//   //     throw new Error(
//   //       "Fee not found"
//   //     );

//   //   const dueAmount =
//   //     Number(fee.amount) -
//   //     Number(fee.paidAmount);

//   //   const order =
//   //     await razorpay.orders.create({
//   //       amount: dueAmount * 100,
//   //       currency: "INR",
//   //       receipt: `fee_${fee.id}_${Date.now()}`,
//   //     });

//   //   await this.paymentRepo.create({
//   //     studentFee: fee,
//   //     razorpayOrderId: order.id,
//   //     amount: dueAmount,
//   //   });

//   //   return order;
//   // }


//   async createOrder(studentFeeId: number) {
//   const fee =
//     await this.feeRepo.findStudentFeeById(
//       studentFeeId
//     );

//   if (!fee) {
//     throw new Error(
//       `Fee not found for ID: ${studentFeeId}`
//     );
//   }

//   const dueAmount =
//     parseFloat(fee.amount as any) -
//     parseFloat(fee.paidAmount as any);

//   console.log("DUE AMOUNT:", dueAmount);

//   if (dueAmount <= 0) {
//     throw new Error(
//       "No pending amount to pay"
//     );
//   }

//   const order =
//     await razorpay.orders.create({
//       amount: Math.round(dueAmount * 100),
//       currency: "INR",
//       receipt: `fee_${fee.id}_${Date.now()}`,
//     });

//   await this.paymentRepo.create({
//     studentFee: fee,
//     razorpayOrderId: order.id,
//     amount: dueAmount,
//   });

//   return order;
// }

//   async verifyPayment(
//     payload: any
//   ) {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//     } = payload;
// console.log("VERIFY PAYLOAD:", payload);

//     const generated =
//       crypto
//         .createHmac(
//           "sha256",
//           process.env
//             .RAZORPAY_KEY_SECRET!
//         )
//         .update(
//           `${razorpay_order_id}|${razorpay_payment_id}`
//         )
//         .digest("hex");

//     if (
//       generated !==
//       razorpay_signature
//     ) {
//       throw new Error(
//         "Payment verification failed"
//       );
//     }

//     const payment =
//       await this.paymentRepo.findByOrderId(
//         razorpay_order_id
//       );
//   // ✅ STEP 2: DB data check
//   console.log("PAYMENT BEFORE SAVE:", payment)
//     if (!payment)
//       throw new Error(
//         "Payment not found"
//       );

//     payment.status = "SUCCESS" as any;
//     payment.razorpayPaymentId =
//       razorpay_payment_id;
//     payment.razorpaySignature =
//       razorpay_signature;

//     await this.paymentRepo.update(
//       payment
//     );

//     const fee =
//       payment.studentFee;

//     fee.paidAmount =
//       Number(fee.paidAmount) +
//       Number(payment.amount);

//     fee.status =
//       fee.paidAmount >= fee.amount
//         ? "PAID" as any
//         : "PARTIAL" as any;

//     await this.feeRepo.updateStudentFee(
//       fee
//     );

//     return payment;
//   }

// //   async getReceipt(orderId: string) {
// //   const payment = await this.paymentRepo.findByOrderId(orderId);

// //   if (!payment) {
// //     throw new Error("Receipt not found");
// //   }

// //   return {
// //     orderId: payment.razorpayOrderId,
// //     paymentId: payment.razorpayPaymentId,
// //     amount: payment.amount,
// //     status: payment.status,
// //     date: payment.createdAt,

// //     studentName:
// //       payment.studentFee.student?.user?.name,

// //     feeType:
// //       payment.studentFee.feeStructure?.feeType,

// //     semester:
// //       payment.studentFee.feeStructure?.semester,
// //   };
// // }

// async getReceipt(orderId: string) {
//   const payment = await this.paymentRepo.findByOrderId(orderId);

//   if (!payment) {
//     throw new Error("Receipt not found");
//   }

//   return {
//     orderId: payment.razorpayOrderId,
//     paymentId: payment.razorpayPaymentId,
//     amount: payment.amount,
//     status: payment.status,
//     date: payment.createdAt,

//     studentName:
//       payment.studentFee?.student?.user?.name || "N/A",

//     feeType:
//       payment.studentFee?.feeStructure?.feeType || "N/A",

//     semester:
//       payment.studentFee?.feeStructure?.semester || "N/A",
//   };
// }
// }
import { FeeStatus } from "../fee/student-fee.entity";
import { razorpay } from "../../config/razorpay.config";
import { PaymentRepository } from "./payment.repository";
import { FeeRepository } from "../fee/fee.repository";
import crypto from "crypto";

export class PaymentService {
  private paymentRepo = new PaymentRepository();
  private feeRepo = new FeeRepository();

  // ✅ CREATE ORDER (SECURE)
  async createOrder(studentFeeId: number, user: any) {

    const fee = await this.feeRepo.findStudentFeeById(
      studentFeeId,
      user // 🔥 FIX
    );

    if (!fee) {
      throw new Error("Fee not found or unauthorized");
    }

    // 🎓 STUDENT restriction
    const role = user.roles?.[0]?.role?.name;
    if (role === "STUDENT") {
      if (fee.student?.user?.id !== user.id) {
        throw new Error("Unauthorized");
      }
    }

    const dueAmount =
      Number(fee.amount) - Number(fee.paidAmount);

    if (dueAmount <= 0) {
      throw new Error("No pending amount");
    }

    const order = await razorpay.orders.create({
      amount: Math.round(dueAmount * 100),
      currency: "INR",
      receipt: `fee_${fee.id}_${Date.now()}`,
    });

    await this.paymentRepo.create(
      {
        studentFee: fee,
        razorpayOrderId: order.id,
        amount: dueAmount,
      },
      user // 🔥 FIX
    );

    return order;
  }

  // ✅ VERIFY PAYMENT (SECURE)
  async verifyPayment(payload: any, user: any) {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = payload;

    const generated = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generated !== razorpay_signature) {
      throw new Error("Payment verification failed");
    }

    const payment = await this.paymentRepo.findByOrderId(
      razorpay_order_id,
      user // 🔥 FIX
    );

    if (!payment) {
      throw new Error("Payment not found or unauthorized");
    }

    payment.status = "SUCCESS" as any;
    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;

    await this.paymentRepo.update(payment);

    const fee = payment.studentFee;

    fee.paidAmount =
      Number(fee.paidAmount) + Number(payment.amount);

    fee.status =
  fee.paidAmount >= fee.amount
    ? FeeStatus.PAID
    : FeeStatus.PARTIAL;

    await this.feeRepo.updateStudentFee(fee);

    return payment;
  }

  // ✅ RECEIPT (SECURE)
  async getReceipt(orderId: string, user: any) {

    const payment = await this.paymentRepo.findByOrderId(
      orderId,
      user // 🔥 FIX
    );

    if (!payment) {
      throw new Error("Receipt not found");
    }

    return {
      orderId: payment.razorpayOrderId,
      paymentId: payment.razorpayPaymentId,
      amount: payment.amount,
      status: payment.status,
      date: payment.createdAt,

      studentName:
        payment.studentFee?.student?.user?.name,

      feeType:
        payment.studentFee?.feeStructure?.feeType,

      semester:
        payment.studentFee?.feeStructure?.semester,
        collegeName:
    payment.studentFee?.student?.college?.name,
    collegeAddress:
    payment.studentFee?.student?.college?.address,
    };
  }
}