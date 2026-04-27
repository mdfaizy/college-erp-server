// import { AppDataSource } from "../../config/data-source";
// import { AttendanceSession } from "./attendanceSession.entity";
// import { AttendanceRecord } from "./attendanceRecord.entity";

// export class AttendanceRepository {
//   private attendanceSessionRepo =
//     AppDataSource.getRepository(AttendanceSession);

//   private attendanceRecordRepo =
//     AppDataSource.getRepository(AttendanceRecord);

//   // Create Attendance Session
//   async createAttendanceSession(data: Partial<AttendanceSession>) {
//     const session = this.attendanceSessionRepo.create(data);
//     return await this.attendanceSessionRepo.save(session);
//   }

//   // Bulk Create Attendance Records
//   async createAttendanceRecords(data: Partial<AttendanceRecord>[]) {
//     const records = this.attendanceRecordRepo.create(data);
//     return await this.attendanceRecordRepo.save(records);
//   }

//   // Find Existing Attendance Session
//   async findExistingAttendanceSession(
//     date: string,
//     period: number,
//     subjectId: number
//   ) {
//     return await this.attendanceSessionRepo.findOne({
//       where: {
//         date,
//         period,
//         subject: {
//           id: subjectId,
//         },
//       },
//     });
//   }

//   // Get Attendance Records by Student
//   // async getAttendanceByStudent(studentId: number) {
//   //   return await this.attendanceRecordRepo.find({
//   //     where: {
//   //       student: { id: studentId },
//   //     },
//   //     relations: ["attendanceSession"],
//   //   });
//   // }

//   async getAttendanceByStudent(studentId: number) {
//   return await this.attendanceRecordRepo.find({
//     where: {
//       student: { id: studentId },
//     },
//     relations: [
//       "student",                // 🔥 ADD
//       "student.user",           // 🔥 ADD (name/email ke liye)
//       "attendanceSession",
//       "attendanceSession.subject",
//     ],
//     order: {
//       attendanceSession: {
//         date: "DESC",
//       },
//     },
//   });
// }

//   // Get All Attendance Records
//   async getAllAttendanceRecords() {
//     return await this.attendanceRecordRepo.find({
//       relations: ["student"],
//     });
//   }

//   // Update Attendance Record
//   async updateAttendanceRecord(
//     id: number,
//     payload: Partial<AttendanceRecord>
//   ) {
//     await this.attendanceRecordRepo.update(id, payload);

//     return await this.attendanceRecordRepo.findOne({
//       where: { id },
//       relations: ["student", "attendanceSession"],
//     });
//   }

//   // Find Record By Id
//   async findRecordById(id: number) {
//     return await this.attendanceRecordRepo.findOne({
//       where: { id },
//       relations: ["student", "attendanceSession"],
//     });
//   }

//   // Delete Attendance Record
//   async deleteAttendanceRecord(id: number) {
//     return await this.attendanceRecordRepo.delete(id);
//   }

//   async getMonthlyAttendance(
//   studentId: number,
//   month: number,
//   year: number
// ) {
//   return await this.attendanceRecordRepo
//     .createQueryBuilder("record")
//     .leftJoinAndSelect(
//       "record.attendanceSession",
//       "attendanceSession"
//     )
//     .leftJoinAndSelect("record.student", "student")
//     .where("student.id = :studentId", { studentId })
//     .andWhere("MONTH(attendanceSession.date) = :month", { month })
//     .andWhere("YEAR(attendanceSession.date) = :year", { year })
//     .getMany();
// }

// async getSubjectWiseAttendance(studentId: number) {
//   return await this.attendanceRecordRepo
//     .createQueryBuilder("record")
//     .leftJoinAndSelect(
//       "record.attendanceSession",
//       "attendanceSession"
//     )
//     .leftJoinAndSelect("record.student", "student")
//     .where("student.id = :studentId", { studentId })
//     .getMany();
// }


// async getAttendanceHistory() {
//   return await this.attendanceSessionRepo.find({
//     relations: [
//       "semester",
//       "teacher",
//       "records",
//     ],
//     order: {
//       date: "DESC",
//       period: "ASC",
//     },
//   });
// }


// async findSessionById(id: number) {
//   return await this.attendanceSessionRepo.findOne({
//     where: { id },
//     relations: ["teacher"],
//   });
// }

// async updateAttendanceRecords(
//   sessionId: number,
//   records: any[]
// ) {
//   for (const record of records) {
//     await this.attendanceRecordRepo.update(
//       {
//         id: record.id,
//         attendanceSession: { id: sessionId },
//       },
//       {
//         status: record.status,
//       }
//     );
//   }
// }


// async getAttendanceSessionDetails(
//   sessionId: number
// ) {
//   return await this.attendanceRecordRepo.find({
//     where: {
//       attendanceSession: {
//         id: sessionId,
//       },
//     },
//     relations: [
//       "student",
//       "student.user",
//     ],
//   });
// }


// }

import { AppDataSource } from "../../config/data-source";
import { AttendanceSession } from "./attendanceSession.entity";
import { AttendanceRecord } from "./attendanceRecord.entity";

export class AttendanceRepository {
  private attendanceSessionRepo =
    AppDataSource.getRepository(AttendanceSession);

  private attendanceRecordRepo =
    AppDataSource.getRepository(AttendanceRecord);

  // ✅ CREATE SESSION
  async createAttendanceSession(
    data: Partial<AttendanceSession>
  ) {
    const session =
      this.attendanceSessionRepo.create(data);

    return await this.attendanceSessionRepo.save(session);
  }

  // ✅ BULK CREATE RECORDS
  async createAttendanceRecords(
    data: Partial<AttendanceRecord>[]
  ) {
    const records =
      this.attendanceRecordRepo.create(data);

    return await this.attendanceRecordRepo.save(records);
  }

  // ✅ CHECK EXISTING SESSION (WITH TENANT SECURITY)
  async findExistingAttendanceSession(
    date: string,
    period: number,
    subjectId: number,
    user: any
  ) {
    return await this.attendanceSessionRepo.findOne({
      where: {
        date,
        period,
        subject: {
          id: subjectId,
          semester: {
            college: {
              id: user.collegeId, // 🔥 TENANT FILTER
            },
          },
        },
      },
    });
  }

  // ✅ STUDENT ATTENDANCE (SECURE)
  async getAttendanceByStudent(
    studentId: number,
    user: any
  ) {
    return await this.attendanceRecordRepo.find({
      where: {
        student: {
          id: studentId,
          college: {
            id: user.collegeId, // 🔥 FILTER
          },
        },
      },
      relations: [
        "student",
        "student.user",
        "attendanceSession",
        "attendanceSession.subject",
      ],
      order: {
        attendanceSession: {
          date: "DESC",
        },
      },
    });
  }

  // ✅ ALL RECORDS (SECURE)
  async getAllAttendanceRecords(user: any) {
    return await this.attendanceRecordRepo.find({
      where: {
        student: {
          college: {
            id: user.collegeId, // 🔥 FILTER
          },
        },
      },
      relations: ["student"],
    });
  }

  // ✅ UPDATE RECORD
  async updateAttendanceRecord(
    id: number,
    payload: Partial<AttendanceRecord>,
    user: any
  ) {
    const record = await this.attendanceRecordRepo.findOne({
      where: {
        id,
        student: {
          college: {
            id: user.collegeId, // 🔥 SECURITY
          },
        },
      },
    });

    if (!record) {
      throw new Error("Unauthorized or not found");
    }

    await this.attendanceRecordRepo.update(id, payload);

    return await this.attendanceRecordRepo.findOne({
      where: { id },
      relations: ["student", "attendanceSession"],
    });
  }

  // ✅ FIND RECORD
  async findRecordById(id: number, user: any) {
    return await this.attendanceRecordRepo.findOne({
      where: {
        id,
        student: {
          college: {
            id: user.collegeId, // 🔥 FILTER
          },
        },
      },
      relations: ["student", "attendanceSession"],
    });
  }

  // ✅ DELETE RECORD
  async deleteAttendanceRecord(id: number, user: any) {
    const record = await this.findRecordById(id, user);

    if (!record) {
      throw new Error("Unauthorized or not found");
    }

    return await this.attendanceRecordRepo.delete(id);
  }

  // ✅ MONTHLY (SECURE)
  async getMonthlyAttendance(
    studentId: number,
    month: number,
    year: number,
    user: any
  ) {
    return await this.attendanceRecordRepo
      .createQueryBuilder("record")
      .leftJoinAndSelect(
        "record.attendanceSession",
        "attendanceSession"
      )
      .leftJoinAndSelect("record.student", "student")
      .where("student.id = :studentId", { studentId })
      .andWhere("student.collegeId = :collegeId", {
        collegeId: user.collegeId, // 🔥 FILTER
      })
      .andWhere("MONTH(attendanceSession.date) = :month", {
        month,
      })
      .andWhere("YEAR(attendanceSession.date) = :year", {
        year,
      })
      .getMany();
  }

  // ✅ SUBJECT WISE (SECURE)
  async getSubjectWiseAttendance(
    studentId: number,
    user: any
  ) {
    return await this.attendanceRecordRepo
      .createQueryBuilder("record")
      .leftJoinAndSelect(
        "record.attendanceSession",
        "attendanceSession"
      )
      .leftJoinAndSelect("record.student", "student")
      .where("student.id = :studentId", { studentId })
      .andWhere("student.collegeId = :collegeId", {
        collegeId: user.collegeId, // 🔥 FILTER
      })
      .getMany();
  }

  // ✅ HISTORY (SECURE)
  async getAttendanceHistory(user: any) {
    return await this.attendanceSessionRepo.find({
      where: {
        semester: {
          college: {
            id: user.collegeId, // 🔥 FILTER
          },
        },
      },
      relations: [
        "semester",
        "teacher",
        "records",
      ],
      order: {
        date: "DESC",
        period: "ASC",
      },
    });
  }

  // ✅ SESSION FIND (SECURE)
  async findSessionById(id: number, user: any) {
    return await this.attendanceSessionRepo.findOne({
      where: {
        id,
        semester: {
          college: {
            id: user.collegeId, // 🔥 FILTER
          },
        },
      },
      relations: ["teacher", "semester"],
    });
  }

  // ✅ UPDATE MULTIPLE RECORDS (SECURE)
  async updateAttendanceRecords(
    sessionId: number,
    records: any[],
    user: any
  ) {
    const session = await this.findSessionById(
      sessionId,
      user
    );

    if (!session) {
      throw new Error("Unauthorized session");
    }

    for (const record of records) {
      await this.attendanceRecordRepo.update(
        {
          id: record.id,
          attendanceSession: { id: sessionId },
        },
        {
          status: record.status,
        }
      );
    }
  }

  // ✅ SESSION DETAILS (SECURE)
  async getAttendanceSessionDetails(
    sessionId: number,
    user: any
  ) {
    return await this.attendanceRecordRepo.find({
      where: {
        attendanceSession: {
          id: sessionId,
          semester: {
            college: {
              id: user.collegeId, // 🔥 FILTER
            },
          },
        },
      },
      relations: [
        "student",
        "student.user",
      ],
    });
  }
}