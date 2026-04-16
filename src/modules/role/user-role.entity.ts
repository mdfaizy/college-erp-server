// modules/role/user-role.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Unique,
} from "typeorm";
import { User } from "../user/user.entity";
import { Role } from "./role.entity";

@Entity("user_roles")
@Unique(["user", "role"])
export class UserRole {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.roles, {
    onDelete: "CASCADE",
  })
  user!: User;

  @ManyToOne(() => Role, (role) => role.users, {
    onDelete: "CASCADE",
  })
  role!: Role;
}