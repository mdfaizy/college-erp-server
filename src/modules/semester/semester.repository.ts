import { AppDataSource } from "../../config/data-source";
import { Semester } from "./semester.entity";
import { DeepPartial } from "typeorm";
import { getCollegeFilter } from "../../utils/tenant";
export class SemesterRepository {
  private repo = AppDataSource.getRepository(Semester);

  async create(data: DeepPartial<Semester>) {   // 🔥 CHANGE HERE
    return await this.repo.save(this.repo.create(data));
  }

  async getAll(user: any) {
    return await this.repo.find({
      where: {
      ...getCollegeFilter(user),
    },
      relations: ["course", "college"]
    });
  }
}