// import { HostelRepository } from "./hostel.repository";
// import { HostelAllocationStatus } from "./hostel-allocation.entity";
// import { Student } from "../student/student.entity";
// import { Hostel } from "./hostel.entity";
// import { HostelFloor } from "./hostel-floor.entity";
// import { HostelRoom } from "./hostel-room.entity";
// import { Gender } from "../student/student.enum";
// export class HostelService {
//   private repo = new HostelRepository();

// //   async createHostel(data: any) {
// //     return this.repo.createHostel(data);
// //   }

// async createHostel(data: any) {
//   return this.repo.createHostel({
//     ...data,
//     occupiedBeds: 0,
//   });
// }

// //  async createFloor(data: any) {
// //   return this.repo.createFloor({
// //     floorNumber: data.floorNumber,
// //     name: data.name,
// //     hostel: {
// //       id: data.hostelId,
// //     } as any,
// //   });
// // }

// async createFloor(data: any) {
//   const hostel =
//     await this.repo.findHostelById(
//       data.hostelId
//     );

//   if (!hostel) {
//     throw new Error("Hostel not found");
//   }

//   const usedCapacity =
//     await this.repo.getUsedFloorCapacity(
//       data.hostelId
//     );

//   const remainingCapacity =
//     hostel.totalCapacity -
//     usedCapacity;

//   if (
//     data.totalCapacity >
//     remainingCapacity
//   ) {
//     throw new Error(
//       `Only ${remainingCapacity} capacity left in hostel`
//     );
//   }

//   return this.repo.createFloor({
//     floorNumber: data.floorNumber,
//     name: data.name,
//     totalCapacity:
//       data.totalCapacity,
//     occupiedBeds: 0,
//     hostel: {
//       id: data.hostelId,
//     } as any,
//   });
// }
// async getRooms() {
//   return this.repo.getRooms();
// }
// //  async createRoom(data: any) {
// //   return this.repo.createRoom({
// //     roomNumber: data.roomNumber,
// //     capacity: data.capacity,
// //     hostel: {
// //       id: data.hostelId,
// //     } as any,
// //     floor: {
// //       id: data.floorId,
// //     } as any,
// //   });
// // }

// async createRoom(data: any) {
//   const floor =
//     await this.repo.findFloorById(
//       data.floorId
//     );

//   if (!floor) {
//     throw new Error("Floor not found");
//   }

//   const usedCapacity =
//     await this.repo.getUsedRoomCapacity(
//       data.floorId
//     );

//   const remaining =
//     floor.totalCapacity -
//     usedCapacity;

//   if (
//     data.capacity > remaining
//   ) {
//     throw new Error(
//       `Only ${remaining} capacity left on this floor`
//     );
//   }

//   return this.repo.createRoom({
//     roomNumber: data.roomNumber,
//     capacity: data.capacity,
//     hostel: {
//       id: data.hostelId,
//     } as any,
//     floor: {
//       id: data.floorId,
//     } as any,
//   });
// }
// async getRoomsByFloor(floorId: number) {
//   return this.repo.getRoomsByFloor(floorId);
// }
// async transferHostel(data: any) {
//   const existing = await this.repo.findActiveAllocation(data.studentId);

//   if (!existing) {
//     throw new Error("No active hostel allocation found");
//   }

//   const student = await this.repo.findStudentById(data.studentId);

//   if (!student) {
//     throw new Error("Student not found");
//   }

//   const newRoom = await this.repo.findRoomById(data.newRoomId);

//   if (!newRoom) {
//     throw new Error("Target room not found");
//   }

//   // Gender Validation
//   if (
//     student.gender === Gender.MALE&&
//     newRoom.hostel.type !== "BOYS"
//   ) {
//     throw new Error(
//       "Male student can only transfer to Boys Hostel"
//     );
//   }

//   if (
//     student.gender === Gender.FEMALE &&
//     newRoom.hostel.type !== "GIRLS"
//   ) {
//     throw new Error(
//       "Female student can only transfer to Girls Hostel"
//     );
//   }

//   // ADD HERE
// if (student.gender === Gender.OTHER) {
//   throw new Error(
//     "Please contact hostel admin for allocation"
//   );
// }

//   if (newRoom.occupiedBeds >= newRoom.capacity) {
//     throw new Error("Target room full");
//   }

//   if (existing.room.id === newRoom.id) {
//     throw new Error("Student already in this room");
//   }

//   // Mark old allocation transferred
//   existing.status = HostelAllocationStatus.TRANSFERRED;
//   await this.repo.updateAllocation(existing);

//   // Remove from old room
//   existing.room.occupiedBeds -= 1;

//   if (existing.room.occupiedBeds < existing.room.capacity) {
//     existing.room.status = "AVAILABLE" as any;
//   }

//   await this.repo.updateRoom(existing.room);

//   // Add to new room
//   newRoom.occupiedBeds += 1;

//   if (newRoom.occupiedBeds >= newRoom.capacity) {
//     newRoom.status = "FULL" as any;
//   }

//   await this.repo.updateRoom(newRoom);

//   // Create new allocation
//   const newAllocation = await this.repo.createAllocation({
//     student: { id: data.studentId } as Student,
//     hostel: { id: newRoom.hostel.id } as Hostel,
//     floor: { id: newRoom.floor.id } as HostelFloor,
//     room: { id: newRoom.id } as HostelRoom,
//     status: HostelAllocationStatus.ACTIVE,
//   });

//   // Save transfer history
//   await this.repo.createTransferHistory({
//     student: { id: data.studentId } as Student,
//     fromHostelId: existing.hostel.id,
//     toHostelId: newRoom.hostel.id,
//     fromFloorId: existing.floor.id,
//     toFloorId: newRoom.floor.id,
//     fromRoomId: existing.room.id,
//     toRoomId: newRoom.id,
//     reason: data.reason,
//   });

//   return newAllocation;
// }

//   async assignHostel(data: any) {
//   const student = await this.repo.findStudentById(data.studentId);

//   if (!student) {
//     throw new Error("Student not found");
//   }

//   const existing = await this.repo.findActiveAllocation(data.studentId);

//   if (existing) {
//     throw new Error(
//       "Student already has hostel allocated. Use transfer."
//     );
//   }

//   const room = await this.repo.findRoomById(data.roomId);

//   if (!room) {
//     throw new Error("Room not found");
//   }

//   // Gender Validation
//   if (
//     student.gender === Gender.MALE &&
//     room.hostel.type !== "BOYS"
//   ) {
//     throw new Error(
//       "Male student can only be assigned to Boys Hostel"
//     );
//   }

//   if (
//     student.gender === Gender.FEMALE &&
//     room.hostel.type !== "GIRLS"
//   ) {
//     throw new Error(
//       "Female student can only be assigned to Girls Hostel"
//     );
//   }

//   // ADD HERE
// if (student.gender === Gender.OTHER) {
//   throw new Error(
//     "Please contact hostel admin for allocation"
//   );
// }
//   if (room.occupiedBeds >= room.capacity) {
//     throw new Error("Room capacity full");
//   }

//   room.occupiedBeds += 1;

//   if (room.occupiedBeds >= room.capacity) {
//     room.status = "FULL" as any;
//   }

//   await this.repo.updateRoom(room);

//   return this.repo.createAllocation({
//     student: { id: data.studentId } as Student,
//     hostel: { id: room.hostel.id } as Hostel,
//     floor: { id: room.floor.id } as HostelFloor,
//     room: { id: room.id } as HostelRoom,
//     status: HostelAllocationStatus.ACTIVE,
//   });
// }

// async getAllocations() {
//   return this.repo.getAllAllocations();
// }

// async getTransferHistory() {
//   return this.repo.getTransferHistory();
// }
// async getHostels() {
//   return this.repo.getHostels();
// }
// async getFloorsByHostel(hostelId: number) {
//   return this.repo.getFloorsByHostel(hostelId);
// }

// async listHostels() {
//   return this.repo.getAllHostels();
// }

// async updateHostel(id: number, data: any) {
//   return this.repo.updateHostel(id, data);
// }

// async toggleHostel(id: number) {
//   return this.repo.toggleHostel(id);
// }

// async deleteHostel(id: number) {
//   return this.repo.deleteHostel(id);
// }

// async listFloors() {
//   return this.repo.getAllFloors();
// }

// async updateFloor(id: number, data: any) {
//   return this.repo.updateFloor(id, data);
// }

// async toggleFloor(id: number) {
//   return this.repo.toggleFloor(id);
// }

// async deleteFloor(id: number) {
//   return this.repo.deleteFloor(id);
// }

// async getStudentAllocation(
//   studentId: number
// ) {
//   return this.repo.getStudentActiveAllocation(
//     studentId
//   );
// }

// async getFilteredAllocations(
//   hostelId?: number,
//   roomId?: number
// ) {
//   return this.repo.getAllocationsByFilter(
//     hostelId,
//     roomId
//   );
// }
// }



import { HostelRepository } from "./hostel.repository";
import { Gender } from "../student/student.enum";
import {
  HostelAllocationStatus,
} from "./hostel-allocation.entity";
import { HostelType } from "./hostel.entity";

export class HostelService {
  private repo = new HostelRepository();

  createHostel(data: any) {
    return this.repo.createHostel(data);
  }

//   async assignHostel(data: any) {
//   const student = await this.repo.findStudentById(data.studentId);

//   if (!student) throw new Error("Student not found");

//   const hostel = await this.repo.findHostelById(data.hostelId);

//   if (!hostel) throw new Error("Hostel not found");

//   if (
//     student.gender === Gender.MALE &&
//     hostel.type !== HostelType.BOYS
//   ) {
//     throw new Error("Male can only be assigned Boys Hostel");
//   }

//   if (
//     student.gender === Gender.FEMALE &&
//     hostel.type !== HostelType.GIRLS
//   ) {
//     throw new Error("Female can only be assigned Girls Hostel");
//   }

//   if (hostel.occupiedBeds >= hostel.totalCapacity) {
//     throw new Error("Hostel Full");
//   }

//   const existing =
//     await this.repo.findActiveAllocation(data.studentId);

//   if (existing) {
//     throw new Error("Student already assigned");
//   }

//   // ✅ MARK STUDENT AS HOSTELLER
//   student.isHosteller = true;
//   await this.repo.updateStudentHosteller(
//   student.id,
//   true
// );

//   hostel.occupiedBeds += 1;
//   await this.repo.updateHostel(hostel);

//   return this.repo.createAllocation({
//     student,
//     hostel,
//     semester: data.semester,
//     status: HostelAllocationStatus.ACTIVE,
//   });
// }

async assignHostel(data: any) {
  const student = await this.repo.findStudentById(
    data.studentId
  );

  if (!student) {
    throw new Error("Student not found");
  }

  const hostel = await this.repo.findHostelById(
    data.hostelId
  );

  if (!hostel) {
    throw new Error("Hostel not found");
  }

  if (
    student.gender === Gender.MALE &&
    hostel.type !== HostelType.BOYS
  ) {
    throw new Error(
      "Male can only be assigned Boys Hostel"
    );
  }

  if (
    student.gender === Gender.FEMALE &&
    hostel.type !== HostelType.GIRLS
  ) {
    throw new Error(
      "Female can only be assigned Girls Hostel"
    );
  }

  if (
    hostel.occupiedBeds >= hostel.totalCapacity
  ) {
    throw new Error("Hostel Full");
  }

  const existing =
    await this.repo.findActiveAllocation(
      data.studentId
    );

  if (existing) {
    throw new Error(
      "Student already assigned"
    );
  }

  // ✅ Update Student Hosteller Flag
  await this.repo.updateStudentHosteller(
    student.id,
    true
  );

  const updatedStudent =
  await this.repo.findStudentById(student.id);

console.log(
  "Student After Hosteller Update:",
  updatedStudent
);
  // ✅ Update Hostel Occupancy
  hostel.occupiedBeds += 1;
  await this.repo.updateHostel(hostel);

  // Optional: Keep response object in sync
  student.isHosteller = true;

  return this.repo.createAllocation({
    student,
    hostel,
    semester: data.semester,
    status:
      HostelAllocationStatus.ACTIVE,
  });
}

  async transferHostel(data: any) {
    const allocation = await this.repo.findActiveAllocation(data.studentId);
    if (!allocation) throw new Error("No active allocation");

    const newHostel = await this.repo.findHostelById(data.newHostelId);
    if (!newHostel) throw new Error("New hostel not found");

    allocation.status = HostelAllocationStatus.TRANSFERRED;
    await this.repo.updateAllocation(allocation);

    allocation.hostel.occupiedBeds -= 1;
    await this.repo.updateHostel(allocation.hostel);

    newHostel.occupiedBeds += 1;
    await this.repo.updateHostel(newHostel);

    await this.repo.createTransferHistory({
      studentId: data.studentId,
      fromHostelId: allocation.hostel.id,
      toHostelId: newHostel.id,
      semester: data.semester,
    });

    return this.repo.createAllocation({
      student: allocation.student,
      hostel: newHostel,
      semester: data.semester,
      status: HostelAllocationStatus.ACTIVE,
    });
  }

  getHostels() {
    return this.repo.getAllHostels();
  }

  getAllocations() {
    return this.repo.getAllocations();
  }
}