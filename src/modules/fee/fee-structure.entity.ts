// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
// } from "typeorm";

// export enum FeeType {
//   COLLEGE = "COLLEGE",
//   HOSTEL = "HOSTEL",
//   MESS = "MESS",
// }

// @Entity("fee_structures")
// export class FeeStructure {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @Column({
//     type: "enum",
//     enum: FeeType,
//   })
//   feeType!: FeeType;

//   @Column()
//   semester!: number;

//   @Column("decimal", {
//     precision: 10,
//     scale: 2,
//   })
//   amount!: number;

//   @Column({ default: true })
//   isActive!: boolean;
// }


import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Unique,
} from "typeorm";

export enum FeeType {
  COLLEGE = "COLLEGE",
  HOSTEL = "HOSTEL",
  MESS = "MESS",
}

@Unique(["feeType", "semester"])
@Entity("fee_structures")
export class FeeStructure {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "enum",
    enum: FeeType,
  })
  feeType!: FeeType;

  @Column()
  semester!: number;

  @Column("decimal", {
    precision: 10,
    scale: 2,
  })
  amount!: number;

  @Column({ default: true })
  isActive!: boolean;
}