// src/modules/role/role.repository.ts
import { AppDataSource } from "../../config/data-source";
import { Role } from "./role.entity";
import { Permission } from "../permission/permission.entity";
import { RolePrivilege } from "./role-privilege.entity";
import { In } from "typeorm";

export class RoleRepository {
  private repo = AppDataSource.getRepository(Role);
  private permissionRepo = AppDataSource.getRepository(Permission);

  // findAllByCollege(collegeId: number) {
  //   return this.repo.find({
  //     where: { collegeId },
  //     relations: ["privileges", "privileges.permission"]
  //   });
  // }

  async findAllByCollege(collegeId: number) {
  const roles = await this.repo.find({
    where: { collegeId },
    relations: ["privileges", "privileges.permission"]
  });

  // ✅ clean response
  return roles.map((role) => ({
    id: role.id,
    name: role.name,
    collegeId: role.collegeId,
    permissions: role.privileges.map((p) => p.permission.key),
  }));
}

  // findById(id: number, collegeId: number) {
  //   return this.repo.findOne({
  //     where: { id, collegeId }, // 🔥 FILTER
  //     relations: ["privileges", "privileges.permission"]
  //   });
  // }

  async findEntityById(id: number, collegeId: number) {
  return this.repo.findOne({
    where: { id, collegeId },
    relations: ["privileges", "privileges.permission"]
  });
}


// ✅ UPDATE ROLE
async updateRole(
  id: number,
  name: string,
  collegeId: number
) {
  const role = await this.findEntityById(id, collegeId);

  if (!role) throw new Error("Role not found");

  role.name = name;

  return await this.repo.save(role);
}
async findById(id: number, collegeId: number) {
  const role = await this.findEntityById(id, collegeId);

  if (!role) return null;

  return {
    id: role.id,
    name: role.name,
    collegeId: role.collegeId,
    permissions: role.privileges.map((p) => p.permission.key),
  };
}

createRole(name: string, collegeId: number) {
    const role = this.repo.create({ name, collegeId });
    return this.repo.save(role);
  }

// async assignPermissions(roleId: number, permissionIds: number[], collegeId: number) {
//   const role = await this.findById(roleId, collegeId);
//   if (!role) throw new Error("Role not found");

//   // ✅ existing permissions
//   const existingPermissionIds =
//     role.privileges?.map((p) => p.permission.id) || [];

//   // ✅ filter duplicates
//   const filteredIds = permissionIds.filter(
//     (id) => !existingPermissionIds.includes(id)
//   );

//   const permissions = await this.permissionRepo.find({
//     where: { id: In(filteredIds) },
//   });

//   const newPrivileges = permissions.map((perm) => {
//     const rp = new RolePrivilege();
//     rp.role = role;
//     rp.permission = perm;
//     return rp;
//   });

//   role.privileges = [...(role.privileges || []), ...newPrivileges];

//   return this.repo.save(role);
// }

async assignPermissions(
  roleId: number,
  permissionIds: number[],
  collegeId: number
): Promise<Role> {

  const role = await this.findEntityById(roleId, collegeId);
  if (!role) throw new Error("Role not found");

  const permissions = await this.permissionRepo.find({
    where: { id: In(permissionIds) },
  });

  const rolePrivilegeRepo = AppDataSource.getRepository(RolePrivilege);

  // ✅ OPTIONAL (recommended): remove old permissions first
  await rolePrivilegeRepo.delete({ role: { id: roleId } });

  const newPrivileges = permissions.map((perm) => {
    const rp = new RolePrivilege();
    rp.role = role;
    rp.permission = perm;
    return rp;
  });

  await rolePrivilegeRepo.save(newPrivileges);

  // 🔁 fetch updated role
  const updatedRole = await this.findEntityById(roleId, collegeId);

  // ✅ CRITICAL FIX (no null return)
  if (!updatedRole) {
    throw new Error("Role not found after update");
  }

  return updatedRole;
}

 async deleteRole(id: number, collegeId: number) {
  const role = await this.findEntityById(id, collegeId); // ✅ FIX
  if (!role) throw new Error("Role not found");

  await this.repo.remove(role);
}
}