import { AppDataSource } from "../../config/data-source";
import { Teacher } from "./teacher.entity";
import { getCollegeFilter } from "../../utils/tenant";
export class TeacherRepository {
  private repo = AppDataSource.getRepository(Teacher);

  // ✅ Create
  async createTeacher(data: Partial<Teacher>) {
    const teacher = this.repo.create(data);
    return await this.repo.save(teacher);
  }

  // ✅ Find All
 
async findAll(user: any) {
  return await this.repo.find({
    where: {
      ...getCollegeFilter(user),
    },
    relations: ["user"],
  });
}

  // ✅ Find By ID
async findById(id: number, user: any) {
  return await this.repo.findOne({
    where: {
      id,
      ...getCollegeFilter(user),
    },
    relations: ["user"],
  });
}

  // ✅ Update
async updateTeacher(id: number, data: Partial<Teacher>, user: any) {
  const teacher = await this.findById(id, user);

  if (!teacher) {
    throw new Error("Not found or unauthorized");
  }

  Object.assign(teacher, data);

  return await this.repo.save(teacher);
}

  // ✅ Delete
async deleteTeacher(id: number, user: any) {
  const teacher = await this.findById(id, user);

  if (!teacher) {
    throw new Error("Not found or unauthorized");
  }

  await this.repo.remove(teacher);

  return true;
}
}