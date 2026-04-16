import { DepartmentRepository } from "./department.repository";
import { Course } from "../course/course.entity";
import { DeepPartial } from "typeorm";
import { Department } from "./department.entity";

export class DepartmentService {
  private repo = new DepartmentRepository();

//  async create(data: any) {

//   if (!data.course?.id) {
//     throw new Error("courseId is required");
//   }

//   return await this.repo.create({
//     name: data.name,
//     course: {
//       id: data.course.id
//     }
//   });
// }

async create(data: any) {
  console.log("BACKEND RECEIVED:", data); // 🔥 debug

  const { name, courseId } = data;

  if (!courseId) {
    throw new Error("courseId is required");
  }

  return await this.repo.create({
    name,
    course: {
      id: courseId
    }
  });
}

  async getAll() {
    return await this.repo.getAll();
  }
}