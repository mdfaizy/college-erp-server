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

  async getAllStudents() {
    return this.studentRepo.find({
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

  async getStudentById(id: number) {
    return this.studentRepo.findOne({
      where: { id },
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

async updateStudent(student: Student) {
  return await this.studentRepo.save(student);
} 
}