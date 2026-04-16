import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { Role } from "../role/role.entity";

@Entity("role_form_configs")
export class RoleFormConfig {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Role, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "roleId" })
  role!: Role;

  @Column()
  fieldName!: string;

  @Column()
  label!: string;

  @Column()
  type!: string;

  @Column({ default: false })
  required!: boolean;

  @Column({ nullable: true })
  optionsKey?: string;

  @Column({ default: 0 })
  sortOrder!: number;
}