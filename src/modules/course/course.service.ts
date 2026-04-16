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

  async getCourses() {
    return await this.repo.getAll();
  }
}