import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Course } from "../course/course.entity";
import { College } from "../college/college.entity";

@Entity("semesters")
export class Semester {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  number!: number;

  @ManyToOne(() => Course, { onDelete: "CASCADE" })
  course!: Course;

  @ManyToOne(() => College, { onDelete: "CASCADE" })
  college!: College;
}