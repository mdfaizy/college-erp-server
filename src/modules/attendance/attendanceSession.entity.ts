import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from "typeorm";

import { Teacher } from "../teacher/teacher.entity";
import { Semester } from "../semester/semester.entity";
import { Session } from "../session/session.entity";
import { AttendanceRecord } from "./attendanceRecord.entity";
import { Subject } from "../subject/subject.entity";
@Entity()
export class AttendanceSession {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Subject, {
    eager: true,
  })
  subject!: Subject;

  @Column({ type: "date" })
  date!: string;

  @Column({
  type: "int",
})
period!: number;

  @ManyToOne(() => Teacher)
  teacher!: Teacher;

  @ManyToOne(() => Semester)
  semester!: Semester;

  @ManyToOne(() => Session)
  session!: Session;

  @OneToMany(() => AttendanceRecord, (record) => record.attendanceSession, {
    cascade: true,
  })
  records!: AttendanceRecord[];

  @CreateDateColumn()
  createdAt!: Date;
}