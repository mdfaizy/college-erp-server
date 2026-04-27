// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   OneToMany,
// } from "typeorm";
// import { HostelFloor } from "./hostel-floor.entity";
// import { HostelAllocation } from "./hostel-allocation.entity";

// export enum HostelType {
//   BOYS = "BOYS",
//   GIRLS = "GIRLS",
// }

// @Entity("hostels")
// export class Hostel {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @Column({ unique: true })
//   name!: string;

//   @Column({ unique: true })
//   code!: string;

//   @Column({
//     type: "enum",
//     enum: HostelType,
//   })
//   type!: HostelType;

//   @Column({ nullable: true })
//   address!: string;

//   @Column({ default: true })
//   isActive!: boolean;

//   @Column()
// totalCapacity!: number;

// @Column({ default: 0 })
// occupiedBeds!: number;
//   @OneToMany(() => HostelFloor, (floor) => floor.hostel)
//   floors!: HostelFloor[];

//   @OneToMany(() => HostelAllocation, (allocation) => allocation.hostel)
//   allocations!: HostelAllocation[];
// }


import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { HostelAllocation } from "./hostel-allocation.entity";

export enum HostelType {
  BOYS = "BOYS",
  GIRLS = "GIRLS",
}

@Entity("hostels")
export class Hostel {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @Column()
  address!: string;

  @Column()
  totalCapacity!: number;

  @Column({ default: 0 })
  occupiedBeds!: number;

  @Column({
    type: "enum",
    enum: HostelType,
  })
  type!: HostelType;

  @Column({ default: true })
  isActive!: boolean;

  @OneToMany(() => HostelAllocation, (a) => a.hostel)
  allocations!: HostelAllocation[];
}