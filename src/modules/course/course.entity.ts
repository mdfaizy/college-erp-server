import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { College } from "../college/college.entity";

@Entity("courses")
export class Course {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // BCA

  @Column()
  code!: string; // BCA

  @ManyToOne(() => College, { onDelete: "CASCADE" })
  college!: College;
}