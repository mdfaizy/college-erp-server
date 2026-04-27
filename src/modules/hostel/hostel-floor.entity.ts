// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   OneToMany,
// } from "typeorm";
// import { Hostel } from "./hostel.entity";
// import { HostelRoom } from "./hostel-room.entity";

// @Entity("hostel_floors")
// export class HostelFloor {
//   @PrimaryGeneratedColumn()
//   id!: number;

//   @Column()
//   floorNumber!: number;

//   @Column()
//   name!: string;
// @Column({ default: true })
// isActive!: boolean;
//   @Column()
// totalCapacity!: number;

// @Column({ default: 0 })
// occupiedBeds!: number;

//   @ManyToOne(() => Hostel, (hostel) => hostel.floors, {
//     onDelete: "CASCADE",
//   })
//   hostel!: Hostel;

//   @OneToMany(() => HostelRoom, (room) => room.floor)
//   rooms!: HostelRoom[];
// }