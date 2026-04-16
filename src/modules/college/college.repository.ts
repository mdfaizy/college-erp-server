import { AppDataSource } from "../../config/data-source";
import { College } from "./college.entity";
import { Repository } from "typeorm";

export class CollegeRepository {
  private repo: Repository<College>;

  constructor() {
    this.repo = AppDataSource.getRepository(College);
  }

  // ✅ Create
 

  // ✅ Save
  save(college: College) {
    return this.repo.save(college);
  }

  // ✅ Find by Email
  findByEmail(email: string) {
    return this.repo.findOne({
      where: { email },
    });
  }

  // ✅ Find All
  findAll() {
    return this.repo.find({
      where: { isDeleted: false },
      order: { createdAt: "DESC" },
    });
  }

  // ✅ Find By ID
  findById(id: number) {
    return this.repo.findOne({
      where: { id, isDeleted: false },
    });
  }

  // ✅ Update
  async update(id: number, data: Partial<College>) {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  // ✅ Soft Delete
  async softDelete(id: number) {
    return this.repo.update(id, { isDeleted: true });
  }
}