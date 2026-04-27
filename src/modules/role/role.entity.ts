// // src/entity/Role.ts
// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToMany,
//   JoinTable,
// } from "typeorm";
// import { Permission } from "../permission/permission.entity";

// @Entity("roles")
// export class Role {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @Column()
//   name!: string;
// @Column({ type: "int", nullable: true })
// schoolId!: number | null;

//   @ManyToMany(() => Permission, { cascade: true })
//   @JoinTable({
//     name: "role_permissions", // pivot table
//     joinColumn: { name: "roleId", referencedColumnName: "id" },
//     inverseJoinColumn: { name: "permissionId", referencedColumnName: "id" },
//   })
//   permissions!: Permission[];
// }


// modules/role/role.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { UserRole } from "./user-role.entity";
import { RolePrivilege } from "./role-privilege.entity";

@Entity("roles")
export class Role {
  @PrimaryGeneratedColumn()
id!:number;

  @Column()
  name!: string;

 @Column({ type: "int", nullable: true })
  collegeId!: number | null; // ✅ FIXED

  // @OneToMany(() => UserRole, (ur) => ur.role)
  // users!: UserRole[];
  @OneToMany(() => UserRole, (ur) => ur.role)
userRoles!: UserRole[];

  @OneToMany(() => RolePrivilege, (rp) => rp.role)
  privileges!: RolePrivilege[];
}