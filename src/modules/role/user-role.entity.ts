// modules/role/user-role.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn ,
  Unique,
} from "typeorm";
import { User } from "../user/user.entity";
import { Role } from "./role.entity";

@Entity("user_roles")
@Unique(["user", "role"])
export class UserRole {
  @PrimaryGeneratedColumn()
  id!: number;

  // @ManyToOne(() => User, (user) => user.roles, {
  //   onDelete: "CASCADE",
  // })
  // user!: User;

  // @ManyToOne(() => Role, (role) => role.users, {
  //   onDelete: "CASCADE",
  // })
  // role!: Role;

  @ManyToOne(() => User, (user) => user.roles, {
  onDelete: "CASCADE",
})
@JoinColumn({ name: "userId" })   // 🔥 ADD THIS
user!: User;

@ManyToOne(() => Role, (role) => role.userRoles, {
  onDelete: "CASCADE",
})
@JoinColumn({ name: "roleId" })   // 🔥 ADD THIS
role!: Role;
}