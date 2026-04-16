// import { AppDataSource } from "../../config/data-source";
// import { Department } from "./department.entity";

// export class DepartmentRepository {
//   private repo = AppDataSource.getRepository(Department);

//   async create(data: Partial<Department>) {
//     return await this.repo.save(this.repo.create(data));
//   }

//   async getAll() {
//     return await this.repo.find({ relations: ["course"] });
//   }
// }


import { AppDataSource } from "../../config/data-source";
import { Department } from "./department.entity";
import { DeepPartial } from "typeorm";

export class DepartmentRepository {
  private repo = AppDataSource.getRepository(Department);

  async create(data: DeepPartial<Department>) {   // 🔥 CHANGE HERE
    return await this.repo.save(this.repo.create(data));
  }

  async getAll() {
    return await this.repo.find({ relations: ["course"] });
  }
}