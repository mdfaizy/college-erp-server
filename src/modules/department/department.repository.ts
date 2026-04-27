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


// import { AppDataSource } from "../../config/data-source";
// import { Department } from "./department.entity";
// import { DeepPartial } from "typeorm";

// export class DepartmentRepository {
//   private repo = AppDataSource.getRepository(Department);

//   async create(data: DeepPartial<Department>) {   // 🔥 CHANGE HERE
//     return await this.repo.save(this.repo.create(data));
//   }

//   async getAll() {
//     return await this.repo.find({ relations: ["course"] });
//   }
// }

import { AppDataSource } from "../../config/data-source";
import { Department } from "./department.entity";
import { getCollegeFilter } from "../../utils/tenant";

export class DepartmentRepository {
  private repo = AppDataSource.getRepository(Department);

  // ✅ CREATE
  async create(data: Partial<Department>) {
    const dept = this.repo.create(data);
    return await this.repo.save(dept);
  }

  // ✅ GET ALL
  async getAll(user: any) {
    return await this.repo.find({
      where: {
        isDeleted: false,
        ...getCollegeFilter(user),
      },
      relations: ["course", "college"],
      order: { id: "DESC" },
    });
  }

  // ✅ GET BY ID
  async getById(id: number, user: any) {
    return await this.repo.findOne({
      where: {
        id,
        isDeleted: false,
        ...getCollegeFilter(user),
      },
      relations: ["course", "college"],
    });
  }

  // ✅ UPDATE
  async update(id: number, data: Partial<Department>, user: any) {
    const dept = await this.getById(id, user);

    if (!dept) {
      throw new Error("Department not found");
    }

    Object.assign(dept, data);

    return await this.repo.save(dept);
  }

  // ✅ TOGGLE
  async toggle(id: number, user: any) {
    const dept = await this.getById(id, user);

    if (!dept) {
      throw new Error("Department not found");
    }

    dept.isActive = !dept.isActive;

    return await this.repo.save(dept);
  }

  // ✅ DELETE (SOFT)
  async delete(id: number, user: any) {
    const dept = await this.getById(id, user);

    if (!dept) {
      throw new Error("Department not found");
    }

    dept.isDeleted = true;

    return await this.repo.save(dept);
  }
}