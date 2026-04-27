// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   CreateDateColumn,
// } from "typeorm";
// import { Student } from "../student/student.entity";

// @Entity("hostel_transfer_history")
// export class HostelTransferHistory {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @ManyToOne(() => Student)
//   student!: Student;

//   @Column()
//   fromHostelId!: number;

//   @Column()
//   toHostelId!: number;

//   @Column()
//   fromFloorId!: number;

//   @Column()
//   toFloorId!: number;

//   @Column()
//   fromRoomId!: number;

//   @Column()
//   toRoomId!: number;

//   @Column()
//   reason!: string;

//   @CreateDateColumn()
//   transferredAt!: Date;
// }

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity("hostel_transfer_history")
export class HostelTransferHistory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  studentId!: number;

  @Column()
  fromHostelId!: number;

  @Column()
  toHostelId!: number;

  @Column()
  semester!: number;

  @CreateDateColumn()
  transferredAt!: Date;
}