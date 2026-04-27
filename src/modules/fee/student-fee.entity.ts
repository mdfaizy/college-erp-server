// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   CreateDateColumn,
// } from "typeorm";

// import { Student } from "../student/student.entity";
// import { FeeStructure } from "./fee-structure.entity";

// export enum FeeStatus {
//   PENDING = "PENDING",
//   PARTIAL = "PARTIAL",
//   PAID = "PAID",
// }

// @Entity("student_fees")
// export class StudentFee {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @ManyToOne(() => Student)
//   student!: Student;

//   @ManyToOne(() => FeeStructure)
//   feeStructure!: FeeStructure;

//   @Column("decimal")
//   amount!: number;

//   @Column("decimal", { default: 0 })
//   paidAmount!: number;

//   @Column({
//     type: "enum",
//     enum: FeeStatus,
//     default: FeeStatus.PENDING,
//   })
//   status!: FeeStatus;

//   @CreateDateColumn()
//   createdAt!: Date;
// }


import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
  Index,
  OneToMany
} from "typeorm";

import { Student } from "../student/student.entity";
import { FeeStructure } from "./fee-structure.entity";
import { PaymentTransaction } from "../payment/payment.entity";
export enum FeeStatus {
  PENDING = "PENDING",
  PARTIAL = "PARTIAL",
  PAID = "PAID",
}

@Index(
  "unique_student_fee_structure",
  ["studentId", "feeStructureId"],
  { unique: true }
)
@Entity("student_fees")
export class StudentFee {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  studentId!: number;

  @Column()
  feeStructureId!: number;
  @Column()
  @Index()
  collegeId!: number; 
  @ManyToOne(() => Student)
  @JoinColumn({ name: "studentId" })
  student!: Student;

  @ManyToOne(() => FeeStructure)
  @JoinColumn({ name: "feeStructureId" })
  feeStructure!: FeeStructure;

  @Column("decimal")
  amount!: number;

  @Column("decimal", { default: 0 })
  paidAmount!: number;

  @Column({
    type: "enum",
    enum: FeeStatus,
    default: FeeStatus.PENDING,
  })
  status!: FeeStatus;
@OneToMany(
  () => PaymentTransaction,
  (payment) => payment.studentFee
)
payments!: PaymentTransaction[];
  @CreateDateColumn()
  createdAt!: Date;
}