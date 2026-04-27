import { FeeRepository } from "./fee.repository";
import { FeeStatus } from "./student-fee.entity";

export class FeeService {
  private repo = new FeeRepository();

async createFeeStructure(data: any) {
  const existing =
    await this.repo.findFeeStructure(
      data.feeType,
      data.semester
    );

  if (existing) {
    throw new Error(
      `${data.feeType} fee already exists for semester ${data.semester}`
    );
  }

  return this.repo.createFeeStructure(data);
}
async assignFees(data: any,user:any) {
  const student =
    await this.repo.findStudentById(
      data.studentId,
      user
    );

  if (!student) {
    throw new Error("Student not found");
  }

  const structures =
    await this.repo.findFeeStructuresBySemester(
      data.semester,
     
    );

  if (!structures.length) {
    throw new Error(
      "No Fee Structure Found"
    );
  }

  const createdFees = [];

  for (const structure of structures) {
    if (
      structure.feeType === "HOSTEL" &&
      !student.isHosteller
    ) {
      continue;
    }

    if (
      structure.feeType === "MESS" &&
      !student.isHosteller
    ) {
      continue;
    }

    const existing =
      await this.repo.findExistingFee(
        student.id,
        structure.id,
        user
      );

    // ✅ HARD BLOCK DUPLICATE
    if (existing) {
      throw new Error(
        `${structure.feeType} fee already generated for this student`
      );
    }

    const fee =
      await this.repo.createStudentFee({
        student,
        feeStructure: structure,
        amount: structure.amount,
        paidAmount: 0,
        status: FeeStatus.PENDING,
        collegeId: user.collegeId, 
        
      });

    createdFees.push(fee);
  }

  return createdFees;
}

getEligibleStudents(
  semester: number
) {
  return this.repo.getEligibleStudents(
    semester
  );
}

// getMyFees(studentId: number) {
//   return this.repo.getFeesByStudentId(
//     studentId
//   );
// }

// fee.service.ts

getMyFees(studentId: number,user:any) {
  return this.repo.getFeesByStudentId(studentId,user);
}
  async payFee(
    id: number,
    paidAmount: number, user: any
  ) {
    const fee =
      await this.repo.findStudentFeeById(
        id,user
      );

    if (!fee) {
      throw new Error(
        "Fee Record Not Found"
      );
    }

    fee.paidAmount =
      Number(fee.paidAmount) +
      Number(paidAmount);

    if (
      fee.paidAmount >= fee.amount
    ) {
      fee.status = FeeStatus.PAID;
    } else {
      fee.status =
        FeeStatus.PARTIAL;
    }

    return this.repo.updateStudentFee(
      fee
    );
  }

//   getStudentFees() {
//     return this.repo.getStudentFees();
//   }
// async getStudentFeeById(id: number, user: any) {
//   const fee = await this.repo.findStudentFeeById(id);

//   if (!fee) {
//     throw new Error("Fee not found");
//   }

//   const role = user.roles?.[0]?.role?.name;

//   // 🔒 STUDENT → only own data
//   if (role === "STUDENT") {
//     if (fee.student?.user?.id !== user.id) {
//       throw new Error("Unauthorized access");
//     }
//   }

//   return fee;
// }

async getStudentFeeById(id: number, user: any) {

  // 🔥 tenant + security (repo level)
  const fee = await this.repo.findStudentFeeById(id, user);

  if (!fee) {
    throw new Error("Fee not found or unauthorized");
  }

  const role = user.roles?.[0]?.role?.name;

  // 🎓 STUDENT → only own data
  if (role === "STUDENT") {
    if (fee.student?.user?.id !== user.id) {
      throw new Error("Unauthorized access");
    }
  }

  return fee;
}
// modules/fee/fee.service.ts

async getStudentFees(filters: any, user: any) {
  const role = user?.roles?.[0]?.role?.name;

  // 🎓 STUDENT → only own data
  if (role === "STUDENT") {
    return this.repo.getFeesByStudentId(user.studentId,user);
  }

  // 🏫 ADMIN / SUPER_ADMIN
  return this.repo.getStudentFees(filters, user); // 🔥 PASS USER
}

  
}