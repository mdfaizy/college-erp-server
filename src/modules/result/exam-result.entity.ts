import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from "typeorm";

import { Student } from "../student/student.entity";
import { Exam } from "./exam.entity";

@Entity("exam_results")
export class ExamResult {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Student)
  student!: Student;

  @ManyToOne(() => Exam)
  exam!: Exam;

  @Column()
  obtainedMarks!: number;

  @Column()
  semester!: number;
}