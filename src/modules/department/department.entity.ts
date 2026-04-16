import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Course } from "../course/course.entity";

@Entity("departments")
export class Department {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // CSE

  @ManyToOne(() => Course, { onDelete: "CASCADE" })
  course!: Course;
}