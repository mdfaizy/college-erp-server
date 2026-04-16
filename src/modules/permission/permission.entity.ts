// // src/entity/Permission.ts
// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   CreateDateColumn,
//   UpdateDateColumn,
// } from "typeorm";

// @Entity("permissions")
// export class Permission {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @Column({ unique: true })
//   key!: string;

//   @Column({ nullable: true })
//   description?: string;

//   @CreateDateColumn()
//   createdAt!: Date;

//   @UpdateDateColumn()
//   updatedAt!: Date;
// }


// modules/permission/permission.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { RolePrivilege } from "../role/role-privilege.entity";

@Entity("permissions")
export class Permission {
  @PrimaryGeneratedColumn()
id!: number;

  @Column({ unique: true })
  key!: string; // CREATE_STUDENT

  @Column({ nullable: true })
  description?: string;

  @OneToMany(() => RolePrivilege, (rp) => rp.permission)
  roles!: RolePrivilege[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}