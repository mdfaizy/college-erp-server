import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Unique
} from "typeorm";
import { College } from "../college/college.entity";

@Entity("sessions")
@Unique(["name", "college"]) 
export class Session {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // 2024-2028

  @ManyToOne(() => College, { onDelete: "CASCADE" })
  college!: College;

  @Column({ default: true })
  isActive!: boolean;

  // 🔥 ADD THIS
  @Column({ default: false })
  isDeleted!: boolean;
}