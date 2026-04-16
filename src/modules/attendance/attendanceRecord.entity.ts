import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from "typeorm";

import { Student } from "../student/student.entity";
import { AttendanceSession } from "./attendanceSession.entity";

@Entity()
export class AttendanceRecord {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Student)
  student!: Student;

  @ManyToOne(
    () => AttendanceSession,
    (attendanceSession) => attendanceSession.records,
    { onDelete: "CASCADE" }
  )
  attendanceSession!: AttendanceSession;

  @Column({
    type: "enum",
    enum: ["present", "absent", "late", "leave"],
    default: "present",
  })
  status!: string;
}