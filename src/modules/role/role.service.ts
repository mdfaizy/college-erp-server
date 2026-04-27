// src/modules/role/role.service.ts
import { RoleRepository } from "./role.repository";

export class RoleService {
  private repo = new RoleRepository();

  getAllRoles(collegeId: number) {
    return this.repo.findAllByCollege(collegeId);
  }

  createRole(name: string, collegeId: number) {
    return this.repo.createRole(name, collegeId);
  }


  // ✅ GET ROLE BY ID
getRoleById(id: number, collegeId: number) {
  return this.repo.findById(id, collegeId);
}

// ✅ UPDATE ROLE
updateRole(id: number, name: string, collegeId: number) {
  return this.repo.updateRole(id, name, collegeId);
}

  assignPermissions(roleId: number, permissionIds: number[], collegeId: number) {
    return this.repo.assignPermissions(roleId, permissionIds, collegeId);
  }

  deleteRole(id: number, collegeId: number) {
    return this.repo.deleteRole(id, collegeId);
  }
}