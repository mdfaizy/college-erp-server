import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { College } from "../college/college.entity";
import { Unique } from "typeorm";
@Entity("courses")
@Unique(["code", "college"]) 
export class Course {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // BCA

  // @Column()
  // code!: string; // BCA
  @Column({ unique: false })
code!: string;
 @Column({ default: true })
  isActive!: boolean;

  @Column({ default: false })
  isDeleted!: boolean;
  
  @ManyToOne(() => College, { onDelete: "CASCADE" })
  college!: College;
}