import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from "typeorm";
import { Semester } from "../semester/semester.entity";

@Entity()
export class Subject {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  code!: string;

  @ManyToOne(() => Semester, {
    eager: true,
    onDelete: "CASCADE",
  })
  semester!: Semester;
}