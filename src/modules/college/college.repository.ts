// modules/college/college.repository.ts

import { AppDataSource } from "../../config/data-source";
import { getCollegeFilter } from "../../utils/tenant";
import { College } from "./college.entity";
import { Repository } from "typeorm";

export class CollegeRepository {
  private repo: Repository<College>;

  constructor() {
    this.repo = AppDataSource.getRepository(College);
  }

  async save(college: College) {
    return this.repo.save(college);
  }

  async findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  // 🔥 WITH TENANT FILTER
  async findAll(user: any) {
    return this.repo.find({
      where: {
        isDeleted: false,
        ...getCollegeFilter(user),
      },
      order: { createdAt: "DESC" },
    });
  }

  // 🔥 FIXED (IMPORTANT)
  async findById(id: number, user: any) {
    return this.repo.findOne({
      where: {
        id,
        isDeleted: false,
        ...getCollegeFilter(user),
      },
    });
  }

  async update(id: number, data: Partial<College>) {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async softDelete(id: number) {
    return this.repo.update(id, { isDeleted: true });
  }
}