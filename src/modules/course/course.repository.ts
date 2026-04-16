import { AppDataSource } from "../../config/data-source";
import { Course } from "./course.entity";

export class CourseRepository {
  private repo = AppDataSource.getRepository(Course);

  async create(data: Partial<Course>) {
    const course = this.repo.create(data);
    return await this.repo.save(course);
  }

  async getAll() {
    return await this.repo.find();
  }
}