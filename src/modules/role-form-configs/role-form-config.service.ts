import { RoleFormConfigRepository } from "./role-form-config.repository";

export class RoleFormConfigService {
  private repo =
    new RoleFormConfigRepository();

  async createField(data: any) {
    return this.repo.create(data);
  }

  async getRoleFields(roleId: number) {
    return this.repo.getByRoleId(roleId);
  }
}