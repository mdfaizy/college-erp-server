// import { AppDataSource } from "../../config/data-source";
// import { PaymentTransaction } from "./payment.entity";

// export class PaymentRepository {
//   repo =
//     AppDataSource.getRepository(
//       PaymentTransaction
//     );

//   create(data: Partial<PaymentTransaction>) {
//     return this.repo.save(
//       this.repo.create(data)
//     );
//   }

//   findByOrderId(orderId: string) {
//     return this.repo.findOne({
//       where: { razorpayOrderId: orderId },
//       relations: ["studentFee","studentFee.student",
//       "studentFee.student.user",
//       "studentFee.feeStructure"],
//     });
//   }

//   update(data: PaymentTransaction) {
//     return this.repo.save(data);
//   }
// }

import { AppDataSource } from "../../config/data-source";
import { PaymentTransaction } from "./payment.entity";

export class PaymentRepository {
  repo = AppDataSource.getRepository(PaymentTransaction);

  // ✅ CREATE
  create(data: Partial<PaymentTransaction>, user: any) {
    return this.repo.save(
      this.repo.create({
        ...data,
        collegeId: user.collegeId, // 🔥 bind college
      })
    );
  }

  // ✅ FIND BY ORDER ID (SECURE)
  findByOrderId(orderId: string, user: any) {

    const isSuperAdmin = user.roles?.some(
      (r: any) => r.role.name === "SUPER_ADMIN"
    );

    if (isSuperAdmin) {
      return this.repo.findOne({
        where: { razorpayOrderId: orderId },
        relations: [
          "studentFee",
          "studentFee.student",
          "studentFee.student.user",
          "studentFee.feeStructure",
        ],
      });
    }

    return this.repo.findOne({
      where: {
        razorpayOrderId: orderId,
        collegeId: user.collegeId, // 🔥 SECURITY
      },
      relations: [
        "studentFee",
        "studentFee.student",
        "studentFee.student.user",
        "studentFee.student.college",
        "studentFee.feeStructure",
        
      ],
    });
  }

  update(data: PaymentTransaction) {
    return this.repo.save(data);
  }
}