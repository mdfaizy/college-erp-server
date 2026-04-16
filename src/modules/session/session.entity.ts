import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne
} from "typeorm";
import { College } from "../college/college.entity";

@Entity("sessions")
export class Session {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string; // 2024-2028

  @ManyToOne(() => College, { onDelete: "CASCADE" })
  college!: College;

  @Column({ default: true })
  isActive!: boolean;
}