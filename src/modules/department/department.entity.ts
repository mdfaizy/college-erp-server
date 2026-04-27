import { Entity, PrimaryGeneratedColumn, Column, ManyToOne,Unique } from "typeorm";
import { Course } from "../course/course.entity";
import { College } from "../college/college.entity";

@Entity("departments")
@Unique(["name", "course"]) 
export class Department {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // CSE
@Column({ default: true })
  isActive!: boolean;

  // ✅ ADD THIS
  @Column({ default: false })
  isDeleted!: boolean;
  @ManyToOne(() => Course, { onDelete: "CASCADE" })
  course!: Course;
   @ManyToOne(() => College, { onDelete: "CASCADE" })
  college!: College;
}