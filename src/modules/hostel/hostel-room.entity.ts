// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   OneToMany,
// } from "typeorm";
// import { Hostel } from "./hostel.entity";
// import { HostelFloor } from "./hostel-floor.entity";
// import { HostelAllocation } from "./hostel-allocation.entity";

// export enum RoomStatus {
//   AVAILABLE = "AVAILABLE",
//   FULL = "FULL",
//   MAINTENANCE = "MAINTENANCE",
// }

// @Entity("hostel_rooms")
// export class HostelRoom {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @Column()
//   roomNumber!: string;

//   @Column()
//   capacity!: number;

//   @Column({ default: 0 })
//   occupiedBeds!: number;
//   @Column({ default: true })
// isActive!: boolean;
//   @Column({
//     type: "enum",
//     enum: RoomStatus,
//     default: RoomStatus.AVAILABLE,
//   })
//   status!: RoomStatus;

//   @ManyToOne(() => Hostel, {
//     onDelete: "CASCADE",
//   })
//   hostel!: Hostel;

//   @ManyToOne(() => HostelFloor, (floor) => floor.rooms, {
//     onDelete: "CASCADE",
//   })
//   floor!: HostelFloor;

//   @OneToMany(() => HostelAllocation, (allocation) => allocation.room)
//   allocations!: HostelAllocation[];
// }