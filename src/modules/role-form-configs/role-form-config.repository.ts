import { AppDataSource } from "../../config/data-source";
import { RoleFormConfig } from "./role-form-config.entity";

export class RoleFormConfigRepository {
  private repo =
    AppDataSource.getRepository(
      RoleFormConfig
    );

  async create(data: Partial<RoleFormConfig>) {
    const item =
      this.repo.create(data);

    return this.repo.save(item);
  }

  async getByRoleId(roleId: number) {
    return this.repo.find({
      where: {
        role: { id: roleId },
      },
      order: {
        sortOrder: "ASC",
      },
    });
  }
}