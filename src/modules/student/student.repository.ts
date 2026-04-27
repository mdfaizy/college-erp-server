// import { AppDataSource } from "../../config/data-source";
// import { Student } from "./student.entity";
// import { StudentAcademic } from "./studentAcademic.entity";
// import { User } from "../user/user.entity";
// import { DeepPartial } from "typeorm";
// export class StudentRepository {

//   private studentRepo = AppDataSource.getRepository(Student);
//   private academicRepo = AppDataSource.getRepository(StudentAcademic);
//   private userRepo = AppDataSource.getRepository(User);

//   // ✅ Create User
//   async createUser(data: DeepPartial<User>) {
//     const user = this.userRepo.create(data);
//     return await this.userRepo.save(user);
//   }

//   // ✅ Create Student
//   async createStudent(data: DeepPartial<Student>): Promise<Student> {   // 🔥 ADD TYPE
//   const student = this.studentRepo.create(data);
//   return await this.studentRepo.save(student);
// }

//   // ✅ Create Academic
//   async createAcademic(data: DeepPartial<StudentAcademic>) {
//     const academic = this.academicRepo.create(data);
//     return await this.academicRepo.save(academic);
//   }

//   // ✅ Find Student by Email
//   async findUserByEmail(email: string) {
//     return await this.userRepo.findOne({
//       where: { email }
//     });
//   }

//   async getUserById(id: number) {
//   return await this.userRepo.findOne({
//     where: { id }
//   });
// }

// async getStudentByUserId(userId: number) {
//   return await this.studentRepo.findOne({
//     where: {
//       user: { id: userId }
//     }
//   });
// }
//   // ✅ Get Full Student Data
//   async getStudentById(id: number) {
//     return await this.studentRepo.findOne({
//       where: { id },
//     //   relations: ["user", "college"]
//     relations: [
//       "user",
//       "college",
//       "academics",
//       "academics.course",   // 🔥 IMPORTANT
//       "academics.department",
//       "academics.session"
//     ]   
//     });
//   }
// // ✅ Get All Students
// async getAllStudents() {
//   return await this.studentRepo.find({
//     relations: [
//       "user",
//       "college",
//       "academics",
//       "academics.course",
//       "academics.department",
//       "academics.session"
//     ]
//   });
// }
//   async getActiveAcademic(studentId: number) {
//   return await this.academicRepo.findOne({
//     where: {
//       student: { id: studentId },
//       isActive: true
//     }
//   });
// }

// async updateAcademic(id: number, data: any) {
//   return await this.academicRepo.update(id, data);
// }
// }


import { AppDataSource } from "../../config/data-source";
import { Student } from "./student.entity";
import { StudentAcademic } from "./studentAcademic.entity";
import { User } from "../user/user.entity";
import { getCollegeFilter } from "../../utils/tenant";

export class StudentRepository {
  private studentRepo =
    AppDataSource.getRepository(Student);

  private academicRepo =
    AppDataSource.getRepository(StudentAcademic);

  private userRepo =
    AppDataSource.getRepository(User);

  async findUserByEmail(email: string) {
    return this.userRepo.findOne({
      where: { email },
    });
  }

  async createUser(data: Partial<User>) {
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }

  async createStudent(data: Partial<Student>) {
    const student = this.studentRepo.create(data);
    return this.studentRepo.save(student);
  }

  async createAcademic(data: Partial<StudentAcademic>) {
    const academic = this.academicRepo.create(data);
    return this.academicRepo.save(academic);
  }

  async getStudentByUserId(userId: number) {
    return this.studentRepo.findOne({
      where: {
        user: { id: userId },
      },
    });
  }


//   async getStudentsBySemester(
//   semesterId: number
// ) {
//   return await this.studentRepo
//     .createQueryBuilder("student")
//     .leftJoinAndSelect(
//       "student.user",
//       "user"
//     )
//     .leftJoinAndSelect(
//       "student.academics",
//       "academic"
//     )
//     .where(
//       "academic.semesterId = :semesterId",
//       { semesterId }
//     )
//     .andWhere(
//       "academic.isActive = true"
//     )
//     .getMany();
// }

async getStudentsBySemester(
  semesterId: number,
  user: any
) {
  return await this.studentRepo
    .createQueryBuilder("student")
    .leftJoinAndSelect("student.user", "user")
    .leftJoinAndSelect("student.academics", "academic")
    .where("academic.semesterId = :semesterId", { semesterId })
    .andWhere("academic.isActive = true")
    .andWhere("student.collegeId = :collegeId", {
      collegeId: user.collegeId,
    })
    .getMany();
}

// async getAllStudents(user: any) {
//   return this.studentRepo.find({
//     where: {
//       ...getCollegeFilter(user),
//     },
//     relations: [
//       "user",
//       "college",
//       "academics",
//       "academics.course",
//       "academics.department",
//       "academics.session",
//     ],
//   });
// }

async getAllStudents({ page, limit, search, user }: any) {
  const qb = this.studentRepo
    .createQueryBuilder("student")
    .leftJoinAndSelect("student.user", "user")
    .leftJoinAndSelect("student.academics", "academic")
    .leftJoinAndSelect("academic.course", "course")
    .leftJoinAndSelect("academic.department", "department")
    .leftJoinAndSelect("academic.session", "session")
    .where("student.collegeId = :collegeId", {
      collegeId: user.collegeId,
    });

  // 🔍 SEARCH
  if (search) {
    qb.andWhere(
      `(user.name LIKE :search OR student.mobile LIKE :search)`,
      { search: `%${search}%` }
    );
  }

  // 📄 PAGINATION
  qb.skip((page - 1) * limit).take(limit);

  const [data, total] = await qb.getManyAndCount();

  return {
    data,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}
async getStudentById(id: number, user: any) {
  return this.studentRepo.findOne({
    where: {
      id,
      ...getCollegeFilter(user),
    },
    relations: [
      "user",
      "college",
      "academics",
      "academics.course",
      "academics.department",
      "academics.session",
    ],
  });
}


  async getActiveAcademic(studentId: number) {
  return await this.academicRepo.findOne({
    where: {
      student: { id: studentId },
      isActive: true,
    },
    relations: [
      "student",
      "course",
      "department",
      "session",
    ],
  });
}

async updateAcademic(id: number, data: Partial<StudentAcademic>) {
  await this.academicRepo.update(id, data);

  return await this.academicRepo.findOne({
    where: { id },
  });
}

async getMyProfile(userId: number, user: any) {
  return this.studentRepo.findOne({
    where: {
      user: { id: userId },
      ...getCollegeFilter(user), // 🔥 tenant security
    },
    relations: [
      "user",
      "college",
      "academics",
      "academics.course",
      "academics.department",
      "academics.session",
    ],
  });
}
async updateStudent(student: Student) {
  return await this.studentRepo.save(student);
} 
}