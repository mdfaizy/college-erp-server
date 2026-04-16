import { AppDataSource } from "../../config/data-source";
import { Teacher } from "./teacher.entity";

export class TeacherRepository {
  private repo = AppDataSource.getRepository(Teacher);

  // ✅ Create
  async createTeacher(data: Partial<Teacher>) {
    const teacher = this.repo.create(data);
    return await this.repo.save(teacher);
  }

  // ✅ Find All
  async findAll() {
    return await this.repo.find({
      relations: ["user"],
    });
  }

  // ✅ Find By ID
  async findById(id: number) {
    return await this.repo.findOne({
      where: { id },
      relations: ["user"],
    });
  }

  // ✅ Update
  async updateTeacher(id: number, data: Partial<Teacher>) {
    const teacher = await this.findById(id);

    if (!teacher) {
      throw new Error("Teacher not found");
    }

    Object.assign(teacher, data);

    return await this.repo.save(teacher);
  }

  // ✅ Delete
  async deleteTeacher(id: number) {
    const teacher = await this.findById(id);

    if (!teacher) {
      throw new Error("Teacher not found");
    }

    await this.repo.remove(teacher);

    return true;
  }
}