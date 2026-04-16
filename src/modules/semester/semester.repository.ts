import { AppDataSource } from "../../config/data-source";
import { Semester } from "./semester.entity";
import { DeepPartial } from "typeorm";

export class SemesterRepository {
  private repo = AppDataSource.getRepository(Semester);

  async create(data: DeepPartial<Semester>) {   // 🔥 CHANGE HERE
    return await this.repo.save(this.repo.create(data));
  }

  async getAll() {
    return await this.repo.find({
      relations: ["course", "college"]
    });
  }
}