import { CourseRepository } from "./course.repository";

export class CourseService {
  private repo = new CourseRepository();

  async createCourse(data: any, admin: any) {
    return await this.repo.create({
      name: data.name,
      code: data.code,
      college: admin.college
    });
  }

 async getCourses(user: any) {
  return await this.repo.getAll(user); // 🔥 PASS USER
}

async getCourseById(id: number, user: any) {
    const course = await this.repo.getById(id, user);

    if (!course) {
      throw new Error("Course not found");
    }

    return course;
  }

  // ✅ UPDATE
  async updateCourse(id: number, data: any, user: any) {
    return await this.repo.update(id, data, user);
  }

  // ✅ TOGGLE
  async toggleCourse(id: number, user: any) {
    return await this.repo.toggleStatus(id, user);
  }

  // ✅ DELETE
  async deleteCourse(id: number, user: any) {
    return await this.repo.delete(id, user);
  }
}