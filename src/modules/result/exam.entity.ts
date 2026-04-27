import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from "typeorm";

import { Subject } from "../subject/subject.entity";

@Entity("exams")
export class Exam {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Subject)
  subject!: Subject;

  @Column()
  examName!: string;

  @Column()
  totalMarks!: number;

  @Column({
    default: "INTERNAL",
  })
  examType!: string;

  @Column({ nullable: true })
  examDate?: Date;

  @Column({ default: true })
  isActive!: boolean;
}