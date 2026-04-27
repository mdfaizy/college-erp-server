// import { DepartmentRepository } from "./department.repository";
// import { Course } from "../course/course.entity";
// import { DeepPartial } from "typeorm";
// import { Department } from "./department.entity";

// export class DepartmentService {
//   private repo = new DepartmentRepository();

// //  async create(data: any) {

// //   if (!data.course?.id) {
// //     throw new Error("courseId is required");
// //   }

// //   return await this.repo.create({
// //     name: data.name,
// //     course: {
// //       id: data.course.id
// //     }
// //   });
// // }

// async create(data: any) {
//   console.log("BACKEND RECEIVED:", data); // 🔥 debug

//   const { name, courseId } = data;

//   if (!courseId) {
//     throw new Error("courseId is required");
//   }

//   return await this.repo.create({
//     name,
//     course: {
//       id: courseId
//     }
//   });
// }

//   async getAll() {
//     return await this.repo.getAll();
//   }
// }

import { DepartmentRepository } from "./department.repository";
import { AppDataSource } from "../../config/data-source";
import { Course } from "../course/course.entity";

export class DepartmentService {
  private repo = new DepartmentRepository();

  async create(data: any, user: any) {
    const { name, courseId } = data;

    if (!courseId) {
      throw new Error("courseId is required");
    }

    const courseRepo = AppDataSource.getRepository(Course);

    // ✅ FIX: type casting
    const course = await courseRepo.findOne({
      where: {
        id: courseId,
        college: {
          id: user.collegeId,
        } as any, // 🔥 IMPORTANT FIX
      },
    });

    if (!course) {
      throw new Error("Invalid course");
    }

    return await this.repo.create({
      name,

      // ✅ FIX
      course: {
        id: courseId,
      } as any,

      // ✅ FIX
      college: {
        id: user.collegeId,
      } as any,
    });
  }

  async getAll(user: any) {
    return await this.repo.getAll(user);
  }

  async getById(id: number, user: any) {
    const dept = await this.repo.getById(id, user);

    if (!dept) {
      throw new Error("Department not found");
    }

    return dept;
  }

  async update(id: number, data: any, user: any) {
    return await this.repo.update(id, data, user);
  }

  async toggle(id: number, user: any) {
    return await this.repo.toggle(id, user);
  }

  async delete(id: number, user: any) {
    return await this.repo.delete(id, user);
  }
}