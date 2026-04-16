// // import {
// //   Entity,
// //   PrimaryGeneratedColumn,
// //   Column,
// //   ManyToOne,
// //   JoinColumn
// // } from "typeorm";
// // import { Student } from "./student.entity";
// // import { Session } from "../session/session.entity";
// // import { Course } from "../course/course.entity";
// // @Entity("student_academics")
// // export class StudentAcademic {
// //   @PrimaryGeneratedColumn()
// //   id!: number;

// //   @ManyToOne(() => Student, { onDelete: "CASCADE" })
// //   @JoinColumn({ name: "studentId" })
// //   student!: Student;

// //   @ManyToOne(() => Course)
// // course!: Course;

// //   @Column()
// //   departmentId!: number;

// //   @Column()
// //   semesterId!: number;

// //  @ManyToOne(() => Session, { onDelete: "CASCADE" })
// //   session!: Session;
// //   @Column({ unique: true })
// //   rollNo!: string;

// //   @Column({ default: true })
// // isActive!: boolean;
// // }


// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   JoinColumn
// } from "typeorm";

// import { Student } from "./student.entity";
// import { Session } from "../session/session.entity";
// import { Course } from "../course/course.entity";
// import { Department } from "../department/department.entity";

// @Entity("student_academics")
// export class StudentAcademic {
  
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @ManyToOne(() => Student, { onDelete: "CASCADE" })
//   @JoinColumn({ name: "studentId" })
//   student!: Student;

//   @ManyToOne(() => Course)
//   course!: Course;

//   // ✅ FIXED
//   @ManyToOne(() => Department)
//   @JoinColumn({ name: "departmentId" })
//   department!: Department;

//   @Column()
//   semesterId!: number;

//   @ManyToOne(() => Session, { onDelete: "CASCADE" })
//   session!: Session;

//   @Column({ unique: true })
//   rollNo!: string;

//   @Column({ default: true })
//   isActive!: boolean;
// }


import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

import { Student } from "./student.entity";
import { Session } from "../session/session.entity";
import { Course } from "../course/course.entity";
import { Department } from "../department/department.entity";

@Entity("student_academics")
export class StudentAcademic {
  @PrimaryGeneratedColumn()
  id!: number;

  /*
   |--------------------------------------------------------------------------
   | Relations
   |--------------------------------------------------------------------------
   */
  @ManyToOne(() => Student, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "studentId" })
  student!: Student;

  @ManyToOne(() => Course)
  course!: Course;

  @ManyToOne(() => Department)
  @JoinColumn({ name: "departmentId" })
  department!: Department;

  @ManyToOne(() => Session)
  session!: Session;

  /*
   |--------------------------------------------------------------------------
   | Academic Info
   |--------------------------------------------------------------------------
   */
  @Column()
  semesterId!: number;

  @Column({ unique: true })
  rollNo!: string;

  /*
   |--------------------------------------------------------------------------
   | Promotion Tracking
   |--------------------------------------------------------------------------
   */
  @Column({ default: true })
  isActive!: boolean;

  @Column({ default: false })
  isPromoted!: boolean;

  @Column({ nullable: true })
  promotedFromAcademicId?: number;

  @Column({ type: "timestamp", nullable: true })
  promotionDate?: Date;

  /*
   |--------------------------------------------------------------------------
   | Academic Performance / ERP Support
   |--------------------------------------------------------------------------
   */
  @Column({ default: false })
  hasBacklog!: boolean;

  @Column({ default: false })
  isRepeatSemester!: boolean;

  @Column({ nullable: true })
  remarks?: string;

  /*
   |--------------------------------------------------------------------------
   | Audit
   |--------------------------------------------------------------------------
   */
  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}