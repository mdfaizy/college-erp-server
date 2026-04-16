// modules/role/role-privilege.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from "typeorm";
import { Role } from "./role.entity";
import { Permission } from "../permission/permission.entity";

@Entity("role_privileges")
@Unique(["role", "permission"])
export class RolePrivilege {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Role, (role) => role.privileges, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "roleId" }) // ✅ explicit
  role!: Role;

  @ManyToOne(() => Permission, (perm) => perm.roles, {
    onDelete: "CASCADE",
  })
  permission!: Permission;
}