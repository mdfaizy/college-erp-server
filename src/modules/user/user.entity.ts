// modules/user/user.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from "typeorm";
import { College } from "../college/college.entity";
import { UserRole } from "../role/user-role.entity";
import {Token} from "../token/token.entity"
import { Student } from "../student/student.entity";
import { Teacher } from "../teacher/teacher.entity";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ default: false })
  isDeleted!: boolean;

  @Column({ default: false })
  emailVerified!: boolean;

  @ManyToOne(() => College, (college) => college.users, {
    onDelete: "CASCADE",
    nullable: true
  })
  college!: College| null;

  @OneToMany(() => UserRole, (ur) => ur.user)
  roles!: UserRole[];

  @OneToMany(() => Token, (token) => token.user)
 tokens!: Token[];
  // Uncomment when ready
  // @OneToMany(() => Student, (student) => student.user)
  // students!: Student[];

  @OneToOne(() => Student, (student) => student.user)
student!: Student;

  @OneToMany(() => Teacher, (teacher) => teacher.user)
  teachers!: Teacher[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}