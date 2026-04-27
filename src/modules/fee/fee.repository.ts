  import { AppDataSource } from "../../config/data-source";

  import { FeeStructure } from "./fee-structure.entity";
  import { StudentFee } from "./student-fee.entity";
  import { Student } from "../student/student.entity";

  export class FeeRepository {
    feeStructureRepo =
      AppDataSource.getRepository(FeeStructure);

    studentFeeRepo =
      AppDataSource.getRepository(StudentFee);

    studentRepo =
      AppDataSource.getRepository(Student);

    createFeeStructure(data: Partial<FeeStructure>) {
      return this.feeStructureRepo.save(
        this.feeStructureRepo.create(data)
      );
    }
    findFeeStructure(
    feeType: string,
    semester: number
  ) {
    return this.feeStructureRepo.findOne({
      where: {
        feeType: feeType as any,
        semester,
      },
    });
  }

  async getEligibleStudents(
    semester: number
  ) {
    return this.studentRepo
      .createQueryBuilder("student")
      .leftJoinAndSelect(
        "student.user",
        "user"
      )
      .where((qb) => {
        const subQuery = qb
          .subQuery()
          .select("sf.studentId")
          .from(
            "student_fees",
            "sf"
          )
          .innerJoin(
            "fee_structures",
            "fs",
            "sf.feeStructureId = fs.id"
          )
          .where(
            "fs.semester = :semester"
          )
          .getQuery();

        return (
          "student.id NOT IN " +
          subQuery
        );
      })
      .setParameter(
        "semester",
        semester
      )
      .getMany();
  }


    findFeeStructuresBySemester(
      semester: number
    ) {
      return this.feeStructureRepo.find({
        where: {
          semester,
          isActive: true,
        },
      });
    }
 getFeesByStudentId(studentId: number, user: any) {
  return this.studentFeeRepo.find({
    where: {
      studentId,
      collegeId: user.collegeId, // 🔥 FIX
    },
    relations: ["feeStructure"],
    order: {
      createdAt: "DESC",
    },
  });
}


    findStudentById(id: number,user:any) {
      return this.studentRepo.findOne({
        where: { id , 
          // college: { id: user.collegeId },
          collegeId: user.collegeId
        },
      });
    }

    createStudentFee(data: Partial<StudentFee>) {
      return this.studentFeeRepo.save(
        this.studentFeeRepo.create(data)
      );
    }

    // findStudentFeeById(id: number) {
    //   return this.studentFeeRepo.findOne({
    //     where: { id },
    //     relations: [
    //       "student",
    //       "student.user",
    //       "student.college", 
    //   "feeStructure",
    //   "payments", 
    //     ],
    //   });
    // }

//     findStudentFeeById(id: number, user: any) {
//   return this.studentFeeRepo.findOne({
//     where: {
//       id,
//       collegeId: user.collegeId, // 🔥 security
//     },
//     relations: ["student", "feeStructure"],
//   });
// }


// async findStudentFeeById(id: number, user: any) {

//   // ✅ SUPER ADMIN → full access
//   const isSuperAdmin = user.roles?.some(
//     (r: any) => r.role.name === "SUPER_ADMIN"
//   );

//   if (isSuperAdmin) {
//     return this.studentFeeRepo.findOne({
//       where: { id },
//       relations: ["student", "student.user", "feeStructure","payments",],
//     });
//   }

//   // ✅ NORMAL USER → only own college
//   return this.studentFeeRepo.findOne({
//     where: {
//       id,
//       collegeId: user.collegeId, // 🔥 MAIN SECURITY
//     },
//     relations: ["student", "student.user", "feeStructure","payments",],
//   });
// }

async findStudentFeeById(id: number, user: any) {

  const isSuperAdmin = user.roles?.some(
    (r: any) => r.role.name === "SUPER_ADMIN"
  );

  if (isSuperAdmin) {
    return this.studentFeeRepo.findOne({
      where: { id },
      relations: [
        "student",
        "student.user",
        "feeStructure",
        "payments",
      ],
    });
  }

  return this.studentFeeRepo.findOne({
    where: {
      id,
      collegeId: user.collegeId, // ✅ correct
    },
    relations: [
      "student",
      "student.user",
      "feeStructure",
      "payments",
    ],
  });
}

    updateStudentFee(data: StudentFee) {
      return this.studentFeeRepo.save(data);
    }

   findExistingFee(studentId: number, feeStructureId: number, user: any) {
  return this.studentFeeRepo.findOne({
    where: {
      studentId,
      feeStructureId,
      collegeId: user.collegeId, // 🔥 FIX
    },
  });
}

  //   getStudentFees() {
  //     return this.studentFeeRepo.find({
  //       relations: [
  //         "student",
  //         "student.user",
  //         "feeStructure",
  //       ],
  //       order: {
  //         createdAt: "DESC",
  //       },
  //     });
  //   }

  //  getStudentFees() {
  //     return this.studentFeeRepo.find({
  //       relations: [
  //         "student",
  //         "student.user",
  //         "feeStructure",
  //       ],
  //       order: {
  //         createdAt: "DESC",
  //       },
  //     });
  //   }

  // getStudentFees(filters: any) {
  //   const query =
  //     this.studentFeeRepo
  //       .createQueryBuilder("fee")
  //       .leftJoinAndSelect(
  //         "fee.student",
  //         "student"
  //       )
  //       .leftJoinAndSelect(
  //         "student.user",
  //         "user"
  //       )
  //       .leftJoinAndSelect(
  //         "fee.feeStructure",
  //         "feeStructure"
  //       )
  //       .leftJoinAndSelect("fee.payments", "payments") 
  //       // .leftJoinAndSelect(
  //       //   "student.academics",
  //       //   "academic"
  //       // )
  //       // .leftJoinAndSelect(
  //       //   "academic.session",
  //       //   "session"
  //       // );

  //       .leftJoinAndSelect("student.academics", "academics")
  //   .leftJoinAndSelect("academics.session", "session");

  //   if (filters.session) {
  //     query.andWhere(
  //       "session.name = :session",
  //       {
  //         session:
  //           filters.session,
  //       }
  //     );
  //   }

  //   if (filters.semester) {
  //     query.andWhere(
  //       "feeStructure.semester = :semester",
  //       {
  //         semester:
  //           Number(filters.semester),
  //       }
  //     );
  //   }

  //   if (filters.feeType) {
  //     query.andWhere(
  //       "feeStructure.feeType = :feeType",
  //       {
  //         feeType:
  //           filters.feeType,
  //       }
  //     );
  //   }

  //   return query.getMany();
  // }

  // modules/fee/fee.repository.ts

getStudentFees(filters: any, user: any) {
  const query = this.studentFeeRepo
    .createQueryBuilder("fee")
    .leftJoinAndSelect("fee.student", "student")
    .leftJoinAndSelect("student.user", "user")
    .leftJoinAndSelect("fee.feeStructure", "feeStructure")
    .leftJoinAndSelect("fee.payments", "payments")
    .leftJoinAndSelect("student.academics", "academics")
    .leftJoinAndSelect("academics.session", "session");

  // 🔥 ROLE CHECK
  const role = user?.roles?.[0]?.role?.name;

  if (role !== "SUPER_ADMIN") {
    query.andWhere("fee.collegeId = :collegeId", {
      collegeId: user.collegeId,
    });
  }

  // 🔍 FILTERS
  if (filters.session) {
    query.andWhere("session.name = :session", {
      session: filters.session,
    });
  }

  if (filters.semester) {
    query.andWhere("feeStructure.semester = :semester", {
      semester: Number(filters.semester),
    });
  }

  if (filters.feeType) {
    query.andWhere("feeStructure.feeType = :feeType", {
      feeType: filters.feeType,
    });
  }

  return query.getMany();
}

  }