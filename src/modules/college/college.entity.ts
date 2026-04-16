// modules/college/college.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

import { User } from "../user/user.entity";
// import other modules when needed

@Entity("colleges")
export class College {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string; // official contact email

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  logo?: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ default: false })
  isDeleted!: boolean;

  // 🔗 RELATIONS

  @OneToMany(() => User, (user) => user.college)
  users!: User[];


  // future use
  // @OneToMany(() => Student, (student) => student.college)
  // students!: Student[];

  // @OneToMany(() => Teacher, (teacher) => teacher.college)
  // teachers!: Teacher[];

  // @OneToMany(() => Fee, (fee) => fee.college)
  // fees!: Fee[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}