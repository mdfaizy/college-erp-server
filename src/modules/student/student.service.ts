// import { StudentRepository } from "./student.repository";
// import bcrypt from "bcrypt";
// import { DeepPartial } from "typeorm";
// export class StudentService {

//   private repo = new StudentRepository();

// //   async createStudent(data: any, adminUser: any) {

// //     // 1️⃣ Check duplicate email
// //     const existing = await this.repo.findUserByEmail(data.email);
// //     if (existing) {
// //       throw new Error("Email already exists");
// //     }

// //     // 2️⃣ Create User
// //     const user = await this.repo.createUser({
// //       name: data.name,
// //       email: data.email,
// //       password: await bcrypt.hash(data.password, 10),
// //       college: adminUser.college
// //     });

// //     // 3️⃣ Create Student
// //     const student = await this.repo.createStudent({
// //       user: user,
// //       college: adminUser.college,
// //       mobile: data.mobile,
// //       address: data.address
// //     });

// //     // 4️⃣ Generate Roll No
// //     const year = new Date().getFullYear();
// //     // const rollNo = `${data.courseCode}-${year}-${student.id}`;
// //     const rollNo = `${data.courseCode}-${year}-${student.id}`;

// //     // 5️⃣ Create Academic
// //     const academic = await this.repo.createAcademic({
// //   student: student,
// //   courseId: data.courseId,
// //   departmentId: data.departmentId,
// //   semesterId: 1,
// //   session: {
// //     id: data.sessionId
// //   },
// //   rollNo
// // });

// //     return { user, student, academic };
// //   }

// async createStudent(data: any, adminUser: any) {

//   let user;

//   // ✅ EXISTING USER
//   if (data.userId) {
//     user = await this.repo.getUserById(data.userId);

//     if (!user) {
//       throw new Error("User not found");
//     }

//   } else {
//     // ✅ NEW USER
//     const existing = await this.repo.findUserByEmail(data.email);
//     if (existing) {
//       throw new Error("Email already exists");
//     }

//     user = await this.repo.createUser({
//       name: data.name,
//       email: data.email,
//       password: await bcrypt.hash(data.password, 10),
//       college: adminUser.college
//     });
//   }

//   // ✅ Check already student
//   const existingStudent = await this.repo.getStudentByUserId(user.id);
//   if (existingStudent) {
//     throw new Error("Student already exists");
//   }

//   // ✅ Create student
//   const student = await this.repo.createStudent({
//     user: user,
//     college: adminUser.college,
//     mobile: data.mobile,
//     address: data.address
//   });

//   // ✅ Academic
//  const academic = await this.repo.createAcademic({
//   student: student,
//   course: { id: data.courseId },
//   department: { id: data.departmentId }, // ✅ FIX
//   semesterId: 1,
//   session: { id: data.sessionId },
//   rollNo: `STD-${Date.now()}`
// });

//   return { user, student, academic };
// }

//   async promoteStudent(studentId: number) {

//   // 1️⃣ Get current active academic
//   const current = await this.repo.getActiveAcademic(studentId);

//   if (!current) {
//     throw new Error("No active academic record found");
//   }

//   // 2️⃣ Max semester check (example: 6)
//   if (current.semesterId >= 6) {
//     throw new Error("Student already in final semester");
//   }

//   // 3️⃣ Deactivate current
//   await this.repo.updateAcademic(current.id, {
//     isActive: false
//   });

//   // 4️⃣ Create next semester record
//  const newAcademic = await this.repo.createAcademic({
//   student: current.student,
//   course: current.course, // ✅ add this
//   department: current.department, // ✅ FIX
//   semesterId: current.semesterId + 1,
//   session: current.session,
//   rollNo: current.rollNo,
//   isActive: true
// });

//   return newAcademic;
// }

// // ✅ GET ALL STUDENTS
// async getAllStudents() {
//   return await this.repo.getAllStudents();
// }

// // ✅ GET SINGLE STUDENT
// async getStudentById(id: number) {
//   const student = await this.repo.getStudentById(id);

//   if (!student) {
//     throw new Error("Student not found");
//   }

//   return student;
// }

// }



import crypto from "crypto";
import { StudentRepository } from "./student.repository";
import { TokenRepository } from "../token/token.repository";
// import { TokenType } from "../token/token.enum";
import { hashPassword } from "../../utils/password";
import { UserService } from "../user/user.service";
export class StudentService {
  private repo = new StudentRepository();
  private tokenRepo = new TokenRepository();
private userService = new UserService();
//   async createStudent(data: any, adminUser: any) {
//     const existing =
//       await this.repo.findUserByEmail(data.email);

//     if (existing) {
//       throw new Error("Email already exists");
//     }

//     const user = await this.repo.createUser({
//       name: data.name,
//       email: data.email,
//       password: "",
//       college: adminUser.college,
//       emailVerified: false,
//     });

//     const student = await this.repo.createStudent({
//       user,
//       college: adminUser.college,
//     });

//     const academic = await this.repo.createAcademic({
//       student,
//       course: { id: data.courseId } as any,
// department: { id: data.departmentId } as any,
// session: { id: data.sessionId } as any,
//       semesterId: 1,
     
//       rollNo: `STD-${Date.now()}`,
//     });

//     const rawToken =
//       crypto.randomBytes(32).toString("hex");

//     const hashedToken = crypto
//       .createHash("sha256")
//       .update(rawToken)
//       .digest("hex");

//     await this.tokenRepo.createToken({
//       token: hashedToken,
//       type: TokenType.SET_PASSWORD,
//       expiresAt: new Date(
//         Date.now() + 5 * 60 * 1000
//       ),
//       user,
//     });

//     const inviteLink =
//       `${process.env.FRONTEND_URL}/set-password?token=${rawToken}`;

//     return {
//       message: "Student created successfully",
//       inviteLink,
//       user,
//       student,
//       academic,
//     };
//   }


  /*
   |--------------------------------------------------------------------------
   | CREATE STUDENT
   |--------------------------------------------------------------------------
   */
  // async createStudent(data: any, adminUser: any) {
  //   const existing =
  //     await this.repo.findUserByEmail(data.email);

  //   if (existing) {
  //     throw new Error("Email already exists");
  //   }

  //   const user = await this.repo.createUser({
  //     name: data.name,
  //     email: data.email,
  //     password: await hashPassword(data.password),

  //     college: {
  //       id: adminUser.collegeId,
  //     } as any,

  //     emailVerified: true,
  //   });

  //   const student = await this.repo.createStudent({
  //     user,

  //     college: {
  //       id: adminUser.collegeId,
  //     } as any,
  //   });

  //   const academic =
  //     await this.repo.createAcademic({
  //       student,

  //       course: {
  //         id: data.courseId,
  //       } as any,

  //       department: {
  //         id: data.departmentId,
  //       } as any,

  //       session: {
  //         id: data.sessionId,
  //       } as any,

  //       semesterId: 1,

  //       rollNo: `STD-${Date.now()}`,
  //     });

  //   return {
  //     message: "Student created successfully",
  //     user,
  //     student,
  //     academic,
  //   };
  // }


  async createStudent(data: any, adminUser: any) {
  const user = await this.userService.createBaseUser({
    name: data.name,
    email: data.email,
    password: data.password,
    roleName: "STUDENT",
    collegeId: adminUser.collegeId,
  });

  const student = await this.repo.createStudent({
    user,
    college: { id: adminUser.collegeId } as any,
    mobile: data.mobile,
    address: data.address,
    fatherName: data.fatherName,
    motherName: data.motherName,
    dob: data.dob,
    gender: data.gender,
    profileCompleted: true,
  });

  const academic = await this.repo.createAcademic({
    student,
    course: { id: data.courseId } as any,
    department: { id: data.departmentId } as any,
    session: { id: data.sessionId } as any,
    semesterId: data.semesterId,
    rollNo: `STD-${Date.now()}`,
  });

  return { user, student, academic };
}
// async getAllStudents(user: any) {
//   return await this.repo.getAllStudents(user);
// }
async getAllStudents({ page, limit, search, user }: any) {
  return await this.repo.getAllStudents({
    page,
    limit,
    search,
    user,
  });
}
  async completeProfile(userId: number, data: any) {
    const student =
      await this.repo.getStudentByUserId(userId);

    if (!student) {
      throw new Error("Student not found");
    }

    Object.assign(student, {
      mobile: data.mobile,
      address: data.address,
      fatherName: data.fatherName,
      motherName: data.motherName,
      dob: data.dob,
      gender: data.gender,
      profileCompleted: true,
    });

    return this.repo["studentRepo"].save(student);
  }

  async promoteStudent(studentId: number) {
  const currentAcademic =
    await this.repo.getActiveAcademic(studentId);

  if (!currentAcademic) {
    throw new Error("No active academic record found");
  }

  const MAX_SEMESTER = 8;

  if (currentAcademic.semesterId >= MAX_SEMESTER) {
    throw new Error(
      "Student already in final semester"
    );
  }

  await this.repo.updateAcademic(
    currentAcademic.id,
    {
      isActive: false,
      isPromoted: true,
      promotionDate: new Date(),
    }
  );

  const newAcademic =
    await this.repo.createAcademic({
      student: currentAcademic.student,
      course: currentAcademic.course,
      department: currentAcademic.department,
      session: currentAcademic.session,
      semesterId:
        currentAcademic.semesterId + 1,
      rollNo: currentAcademic.rollNo,
      isActive: true,
      promotedFromAcademicId:
        currentAcademic.id,
    });

  return newAcademic;
}

// ✅ GET SINGLE STUDENT
async getStudentById(id: number, user: any) {
  const student = await this.repo.getStudentById(id, user);

  if (!student) {
    throw new Error("Not found or unauthorized");
  }

  return student;
}
async getMyProfile(userId: number, user: any) {
  const student = await this.repo.getMyProfile(userId, user);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
}


async getStudentsBySemester(semesterId: number, user: any) {
  return await this.repo.getStudentsBySemester(semesterId, user);
}
async updateMyProfile(
  userId: number,
  data: any
) {
  const student =
    await this.repo.getStudentByUserId(userId);

  if (!student) {
    throw new Error("Student not found");
  }

  Object.assign(student, {
    mobile: data.mobile ?? student.mobile,
    address: data.address ?? student.address,
    fatherName:
      data.fatherName ?? student.fatherName,
    motherName:
      data.motherName ?? student.motherName,
    dob: data.dob ?? student.dob,
    gender: data.gender ?? student.gender,

    aadharNumber:
      data.aadharNumber ??
      student.aadharNumber,

    bloodGroup:
      data.bloodGroup ??
      student.bloodGroup,

    religion:
      data.religion ??
      student.religion,

    category:
      data.category ??
      student.category,

    nationality:
      data.nationality ??
      student.nationality,

    fatherOccupation:
      data.fatherOccupation ??
      student.fatherOccupation,

    motherOccupation:
      data.motherOccupation ??
      student.motherOccupation,

    guardianName:
      data.guardianName ??
      student.guardianName,

    guardianMobile:
      data.guardianMobile ??
      student.guardianMobile,

    annualIncome:
      data.annualIncome ??
      student.annualIncome,

    city: data.city ?? student.city,
    state: data.state ?? student.state,
    pincode:
      data.pincode ?? student.pincode,
    country:
      data.country ?? student.country,

    photo: data.photo ?? student.photo,
    signature:
      data.signature ??
      student.signature,

    profileCompleted: true,
  });

  return await this.repo.updateStudent(
    student
  );
}

async updateStudent(
  studentId: number,
  data: any,
  user: any
) {
  const student =
    await this.repo.getStudentById(
      studentId,
      user
    );

  if (!student) {
    throw new Error("Student not found");
  }

  // ✅ USER NAME UPDATE
  if (data.name) {
    student.user.name = data.name;
  }

  // ✅ BASIC INFO
  Object.assign(student, {
    mobile: data.mobile ?? student.mobile,
    status: data.status ?? student.status,
  });

  await this.repo.updateStudent(student);

  // ✅ ACADEMIC UPDATE
  const academic =
    await this.repo.getActiveAcademic(
      studentId
    );

  if (academic) {
    Object.assign(academic, {
      course: data.courseId
        ? { id: data.courseId }
        : academic.course,

      department: data.departmentId
        ? { id: data.departmentId }
        : academic.department,

      session: data.sessionId
        ? { id: data.sessionId }
        : academic.session,
    });

    await this.repo.updateAcademic(
      academic.id,
      academic
    );
  }

  return {
    student,
    academic,
  };
}

}

