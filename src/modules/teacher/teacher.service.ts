// import { TeacherRepository } from "./teacher.repository";
// import { AppDataSource } from "../../config/data-source";
// import { User } from "../user/user.entity";

// export class TeacherService {
//   private teacherRepo = new TeacherRepository();

//   // ✅ Create Teacher
//   async createTeacher(data: any) {
//     const { userId, subject, qualification, experience, phone } = data;

//     const userRepo = AppDataSource.getRepository(User);

//     const user = await userRepo.findOne({ where: { id: userId } });

//     if (!user) {
//       throw new Error("User not found");
//     }

//     return await this.teacherRepo.createTeacher({
//       subject,
//       qualification,
//       experience,
//       phone,
//       user,
//     });
//   }

//   async getAllTeachers() {
//     return await this.teacherRepo.findAll();
//   }

//   async getTeacherById(id: number) {
//     return await this.teacherRepo.findById(id);
//   }

//   async updateTeacher(id: number, data: any) {
//     return await this.teacherRepo.updateTeacher(id, data);
//   }

//   async deleteTeacher(id: number) {
//     await this.teacherRepo.deleteTeacher(id);
//     return { message: "Teacher deleted successfully" };
//   }
// }


import { TeacherRepository } from "./teacher.repository";
import { UserService } from "../user/user.service";

export class TeacherService {
  private teacherRepo = new TeacherRepository();
  private userService = new UserService();

  async createTeacher(data: any, adminUser: any) {
    const user = await this.userService.createBaseUser({
      name: data.name,
      email: data.email,
      password: data.password,
      roleName: "TEACHERS",
      collegeId: adminUser.collegeId,
    });

    const teacher =
      await this.teacherRepo.createTeacher({
        user,
        college: {
          id: adminUser.collegeId,
        } as any,
        subject: data.subject,
        qualification: data.qualification,
        experience: data.experience,
        phone: data.phone,
      });

    return {
      message: "Teacher created successfully",
      user,
      teacher,
    };
  }

async getAllTeachers(user: any) {
  return await this.teacherRepo.findAll(user);
}

async getTeacherById(id: number, user: any) {
  const teacher = await this.teacherRepo.findById(id, user);

  if (!teacher) {
    throw new Error("Not found or unauthorized");
  }

  return teacher;
}

async updateTeacher(id: number, data: any, user: any) {
  return await this.teacherRepo.updateTeacher(id, data, user);
}

async deleteTeacher(id: number, user: any) {
  await this.teacherRepo.deleteTeacher(id, user);

  return {
    message: "Teacher deleted successfully",
  };
}
}