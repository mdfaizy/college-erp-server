// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   CreateDateColumn,
// } from "typeorm";
// import { Student } from "../student/student.entity";
// import { Hostel } from "./hostel.entity";
// import { HostelFloor } from "./hostel-floor.entity";
// import { HostelRoom } from "./hostel-room.entity";

// export enum HostelAllocationStatus {
//   ACTIVE = "ACTIVE",
//   TRANSFERRED = "TRANSFERRED",
//   VACATED = "VACATED",
// }

// // @Entity("hostel_allocations")
// // export class HostelAllocation {
// //   @PrimaryGeneratedColumn()
// //   id!: number;

// //   @ManyToOne(() => Student)
// //   student!: Student;

// //   @ManyToOne(() => Hostel)
// //   hostel!: Hostel;

// //   @ManyToOne(() => HostelFloor)
// //   floor!: HostelFloor;

// //   @ManyToOne(() => HostelRoom)
// //   room!: HostelRoom;

// //   @Column({
// //     type: "enum",
// //     enum: HostelAllocationStatus,
// //     default: HostelAllocationStatus.ACTIVE,
// //   })
// //   status!: HostelAllocationStatus;

// //   @CreateDateColumn()
// //   allocatedAt!: Date;
// // }

// @Entity("hostel_allocations")
// export class HostelAllocation {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @ManyToOne(() => Student)
//   student!: Student;

//   @ManyToOne(() => Hostel)
//   hostel!: Hostel;

//   @Column()
//   semester!: number;

//   @Column({
//     type: "enum",
//     enum: HostelAllocationStatus,
//     default: HostelAllocationStatus.ACTIVE,
//   })
//   status!: HostelAllocationStatus;

//   @CreateDateColumn()
//   allocatedAt!: Date;
// }

import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
} from "typeorm";
import { Student } from "../student/student.entity";
import { Hostel } from "./hostel.entity";

export enum HostelAllocationStatus {
  ACTIVE = "ACTIVE",
  TRANSFERRED = "TRANSFERRED",
}

@Entity("hostel_allocations")
export class HostelAllocation {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Student)
  student!: Student;

  @ManyToOne(() => Hostel)
  hostel!: Hostel;

  @Column()
  semester!: number;

  @Column({
    type: "enum",
    enum: HostelAllocationStatus,
    default: HostelAllocationStatus.ACTIVE,
  })
  status!: HostelAllocationStatus;

  @CreateDateColumn()
  allocatedAt!: Date;
}