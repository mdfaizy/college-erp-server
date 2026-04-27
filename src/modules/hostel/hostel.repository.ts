// import { AppDataSource } from "../../config/data-source";
// import { Hostel } from "./hostel.entity";
// import { HostelFloor } from "./hostel-floor.entity";
// import { HostelRoom } from "./hostel-room.entity";
// import {
//   HostelAllocation,
//   HostelAllocationStatus,
// } from "./hostel-allocation.entity";
// import { HostelTransferHistory } from "./hostel-transfer-history.entity";
// import { Student } from "../student/student.entity";

// export class HostelRepository {
//     hostelRepo = AppDataSource.getRepository(Hostel);
//     floorRepo = AppDataSource.getRepository(HostelFloor);
//     roomRepo = AppDataSource.getRepository(HostelRoom);
//     allocationRepo = AppDataSource.getRepository(HostelAllocation);
//     transferRepo = AppDataSource.getRepository(HostelTransferHistory);
//     studentRepo = AppDataSource.getRepository(Student);

//   async createHostel(data: Partial<Hostel>) {
//     const hostel = this.hostelRepo.create(data);
//     return this.hostelRepo.save(hostel);
//   }

//   async createFloor(data: Partial<HostelFloor>) {
//     const floor = this.floorRepo.create(data);
//     return this.floorRepo.save(floor);
//   }
// async getRooms() {
//   return this.roomRepo.find({
//     relations: ["hostel", "floor"],
//     order: {
//       id: "DESC",
//     },
//   });
// }
//   async createRoom(data: Partial<HostelRoom>) {
//     const room = this.roomRepo.create(data);
//     return this.roomRepo.save(room);
//   }

//   async findRoomById(id: number) {
//     return this.roomRepo.findOne({
//       where: { id },
//       relations: ["hostel", "floor"],
//     });
//   }

//   async getUsedFloorCapacity(
//   hostelId: number
// ) {
//   const result =
//     await this.floorRepo
//       .createQueryBuilder("floor")
//       .select(
//         "SUM(floor.totalCapacity)",
//         "total"
//       )
//       .where(
//         "floor.hostelId = :hostelId",
//         { hostelId }
//       )
//       .getRawOne();

//   return Number(
//     result.total || 0
//   );
// }

// async getUsedRoomCapacity(
//   floorId: number
// ) {
//   const result =
//     await this.roomRepo
//       .createQueryBuilder("room")
//       .select(
//         "SUM(room.capacity)",
//         "total"
//       )
//       .where(
//         "room.floorId = :floorId",
//         { floorId }
//       )
//       .getRawOne();

//   return Number(
//     result.total || 0
//   );
// }
//   async findActiveAllocation(studentId: number) {
//     return this.allocationRepo.findOne({
//       where: {
//         student: { id: studentId },
//         status: HostelAllocationStatus.ACTIVE,
//       },
//       relations: ["hostel", "floor", "room", "student"],
//     });
//   }

//   async createAllocation(data: Partial<HostelAllocation>) {
//     const allocation = this.allocationRepo.create(data);
//     return this.allocationRepo.save(allocation);
//   }

//   async updateRoom(room: HostelRoom) {
//     return this.roomRepo.save(room);
//   }

//   async updateAllocation(allocation: HostelAllocation) {
//     return this.allocationRepo.save(allocation);
//   }

//   async createTransferHistory(data: Partial<HostelTransferHistory>) {
//     const history = this.transferRepo.create(data);
//     return this.transferRepo.save(history);
//   }

//   async findStudentById(id: number) {
//   return this.studentRepo.findOne({
//     where: { id },
//   });
// }

// async getAllAllocations() {
//   return this.allocationRepo.find({
//     relations: ["student", "hostel", "floor", "room"],
//     order: {
//       allocatedAt: "DESC",
//     },
//   });
// }

// async getTransferHistory() {
//   return this.transferRepo.find({
//     relations: ["student"],
//     order: {
//       transferredAt: "DESC",
//     },
//   });
// }
// async getHostels() {
//   return this.hostelRepo.find({
//     where: { isActive: true },
//     order: { name: "ASC" },
//   });
// }

// async getFloorsByHostel(hostelId: number) {
//   return this.floorRepo.find({
//     where: {
//       hostel: { id: hostelId },
//     },
//     order: {
//       floorNumber: "ASC",
//     },
//   });
// }

// async getAllHostels() {
//   return this.hostelRepo.find({
//     order: {
//       id: "DESC",
//     },
//   });
// }

// async findHostelById(id: number) {
//   return this.hostelRepo.findOne({
//     where: { id },
//   });
// }

// async updateHostel(id: number, data: Partial<Hostel>) {
//   await this.hostelRepo.update(id, data);
//   return this.findHostelById(id);
// }

// async toggleHostel(id: number) {
//   const hostel = await this.findHostelById(id);

//   if (!hostel) {
//     throw new Error("Hostel not found");
//   }

//   hostel.isActive = !hostel.isActive;

//   return this.hostelRepo.save(hostel);
// }

// async deleteHostel(id: number) {
//   const hostel = await this.findHostelById(id);

//   if (!hostel) {
//     throw new Error("Hostel not found");
//   }

//   await this.hostelRepo.remove(hostel);

//   return true;
// }

// async getRoomsByFloor(floorId: number) {
//   return this.roomRepo.find({
//     where: {
//       floor: { id: floorId },
//       isActive: true as any,
//     },
//     relations: ["hostel", "floor"],
//   });
// }
// async getAllFloors() {
//   return this.floorRepo.find({
//     relations: ["hostel"],
//     order: {
//       id: "DESC",
//     },
//   });
// }

// async findFloorById(id: number) {
//   return this.floorRepo.findOne({
//     where: { id },
//     relations: ["hostel"],
//   });
// }

// async updateFloor(id: number, data: Partial<HostelFloor>) {
//   await this.floorRepo.update(id, data);
//   return this.findFloorById(id);
// }


// async getStudentActiveAllocation(
//   studentId: number
// ) {
//   return this.allocationRepo.findOne({
//     where: {
//       student: { id: studentId },
//       status: HostelAllocationStatus.ACTIVE,
//     },
//     relations: [
//       "hostel",
//       "floor",
//       "room",
//       "student",
//     ],
//   });
// }

// async getAllocationsByFilter(
//   hostelId?: number,
//   roomId?: number
// ) {
//   const qb =
//     this.allocationRepo
//       .createQueryBuilder(
//         "allocation"
//       )
//       .leftJoinAndSelect(
//         "allocation.student",
//         "student"
//       )
//       .leftJoinAndSelect(
//         "student.user",
//         "user"
//       )
//       .leftJoinAndSelect(
//         "allocation.hostel",
//         "hostel"
//       )
//       .leftJoinAndSelect(
//         "allocation.floor",
//         "floor"
//       )
//       .leftJoinAndSelect(
//         "allocation.room",
//         "room"
//       )
//       .where(
//         "allocation.status = :status",
//         { status: "ACTIVE" }
//       );

//   if (hostelId) {
//     qb.andWhere(
//       "hostel.id = :hostelId",
//       { hostelId }
//     );
//   }

//   if (roomId) {
//     qb.andWhere(
//       "room.id = :roomId",
//       { roomId }
//     );
//   }

//   return qb.getMany();
// }
// async toggleFloor(id: number) {
//   const floor = await this.findFloorById(id);

//   if (!floor) {
//     throw new Error("Floor not found");
//   }

//   floor.isActive = !floor.isActive;

//   return this.floorRepo.save(floor);
// }

// async deleteFloor(id: number) {
//   const floor = await this.findFloorById(id);

//   if (!floor) {
//     throw new Error("Floor not found");
//   }

//   await this.floorRepo.remove(floor);

//   return true;
// }

// }


import { AppDataSource } from "../../config/data-source";
import { Hostel } from "./hostel.entity";
import { HostelAllocation } from "./hostel-allocation.entity";
import { HostelTransferHistory } from "./hostel-transfer-history.entity";
import { Student } from "../student/student.entity";

export class HostelRepository {
  hostelRepo = AppDataSource.getRepository(Hostel);
  allocationRepo = AppDataSource.getRepository(HostelAllocation);
  transferRepo = AppDataSource.getRepository(HostelTransferHistory);
  studentRepo = AppDataSource.getRepository(Student);

  createHostel(data: Partial<Hostel>) {
    return this.hostelRepo.save(this.hostelRepo.create(data));
  }

  findHostelById(id: number) {
    return this.hostelRepo.findOne({ where: { id } });
  }

  updateHostel(hostel: Hostel) {
    return this.hostelRepo.save(hostel);
  }

  findStudentById(id: number) {
    return this.studentRepo.findOne({ where: { id } });
  }

  // ✅ ADD THIS METHOD
  updateStudent(student: Student) {
    return this.studentRepo.save(student);
  }

//   async updateStudentHosteller(
//   studentId: number,
//   isHosteller: boolean
// ) {
//   await this.studentRepo.update(
//     studentId,
//     { isHosteller }
//   );
  
// }

async updateStudentHosteller(
  studentId: number,
  isHosteller: boolean
) {
  const result = await this.studentRepo.update(
    { id: studentId },
    { isHosteller }
  );

  console.log("Update Result:", result);
}
  findActiveAllocation(studentId: number) {
    return this.allocationRepo.findOne({
      where: {
        student: { id: studentId },
        status: "ACTIVE" as any,
      },
      relations: ["student", "hostel"],
    });
  }

  createAllocation(data: Partial<HostelAllocation>) {
    return this.allocationRepo.save(
      this.allocationRepo.create(data)
    );
  }

  updateAllocation(data: HostelAllocation) {
    return this.allocationRepo.save(data);
  }

  createTransferHistory(data: Partial<HostelTransferHistory>) {
    return this.transferRepo.save(
      this.transferRepo.create(data)
    );
  }

  getAllHostels() {
    return this.hostelRepo.find();
  }

  getAllocations() {
    return this.allocationRepo.find({
      relations: [
        "student",
        "student.user",
        "hostel",
      ],
      order: {
        allocatedAt: "DESC",
      },
    });
  }
}