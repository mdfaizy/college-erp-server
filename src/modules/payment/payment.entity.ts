import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";

import { StudentFee } from "../fee/student-fee.entity";

export enum PaymentStatus {
  CREATED = "CREATED",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
}

@Entity("payment_transactions")
export class PaymentTransaction {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => StudentFee)
  studentFee!: StudentFee;

  @Column()
  razorpayOrderId!: string;

  @Column({ nullable: true })
  razorpayPaymentId!: string;

  @Column({ nullable: true })
  razorpaySignature!: string;

  @Column("decimal")
  amount!: number;
@Column()
collegeId!: number;
  @Column({
    type: "enum",
    enum: PaymentStatus,
    default: PaymentStatus.CREATED,
  })
  status!: PaymentStatus;

  
  @CreateDateColumn()
  createdAt!: Date;
}