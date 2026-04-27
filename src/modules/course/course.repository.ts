import { AppDataSource } from "../../config/data-source";
import { Course } from "./course.entity";
import { getCollegeFilter } from "../../utils/tenant";
export class CourseRepository {
  private repo = AppDataSource.getRepository(Course);

  async create(data: Partial<Course>) {
    const course = this.repo.create(data);
    return await this.repo.save(course);
  }

  async getAll(user: any) {
  return await this.repo.find({
    where: {
      ...getCollegeFilter(user), // 🔥 MAIN FIX
    },
    relations: ["college"],
    order: { id: "DESC" },
  });
}

async getById(id: number, user: any) {
    return await this.repo.findOne({
      where: {
        id,
        isDeleted: false,
        ...getCollegeFilter(user),
      },
      relations: ["college"],
    });
  }

  // ✅ UPDATE
  async update(id: number, data: Partial<Course>, user: any) {
    const course = await this.getById(id, user);

    if (!course) {
      throw new Error("Course not found");
    }

    Object.assign(course, data);

    return await this.repo.save(course);
  }

  // ✅ TOGGLE ACTIVE
  async toggleStatus(id: number, user: any) {
    const course = await this.getById(id, user);

    if (!course) {
      throw new Error("Course not found");
    }

    course.isActive = !course.isActive;

    return await this.repo.save(course);
  }

  // ✅ SOFT DELETE
  async delete(id: number, user: any) {
    const course = await this.getById(id, user);

    if (!course) {
      throw new Error("Course not found");
    }

    course.isDeleted = true;

    return await this.repo.save(course);
  }
}