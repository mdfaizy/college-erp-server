import { AppDataSource } from "../../config/data-source";
import { AttendanceSession } from "./attendanceSession.entity";
import { AttendanceRecord } from "./attendanceRecord.entity";

export class AttendanceRepository {
  private attendanceSessionRepo =
    AppDataSource.getRepository(AttendanceSession);

  private attendanceRecordRepo =
    AppDataSource.getRepository(AttendanceRecord);

  // Create Attendance Session
  async createAttendanceSession(data: Partial<AttendanceSession>) {
    const session = this.attendanceSessionRepo.create(data);
    return await this.attendanceSessionRepo.save(session);
  }

  // Bulk Create Attendance Records
  async createAttendanceRecords(data: Partial<AttendanceRecord>[]) {
    const records = this.attendanceRecordRepo.create(data);
    return await this.attendanceRecordRepo.save(records);
  }

  // Find Existing Attendance Session
  async findExistingAttendanceSession(
    date: string,
    period: number,
    subjectId: number
  ) {
    return await this.attendanceSessionRepo.findOne({
      where: {
        date,
        period,
        subject: {
          id: subjectId,
        },
      },
    });
  }

  // Get Attendance Records by Student
  async getAttendanceByStudent(studentId: number) {
    return await this.attendanceRecordRepo.find({
      where: {
        student: { id: studentId },
      },
      relations: ["attendanceSession"],
    });
  }

  // Get All Attendance Records
  async getAllAttendanceRecords() {
    return await this.attendanceRecordRepo.find({
      relations: ["student"],
    });
  }

  // Update Attendance Record
  async updateAttendanceRecord(
    id: number,
    payload: Partial<AttendanceRecord>
  ) {
    await this.attendanceRecordRepo.update(id, payload);

    return await this.attendanceRecordRepo.findOne({
      where: { id },
      relations: ["student", "attendanceSession"],
    });
  }

  // Find Record By Id
  async findRecordById(id: number) {
    return await this.attendanceRecordRepo.findOne({
      where: { id },
      relations: ["student", "attendanceSession"],
    });
  }

  // Delete Attendance Record
  async deleteAttendanceRecord(id: number) {
    return await this.attendanceRecordRepo.delete(id);
  }

  async getMonthlyAttendance(
  studentId: number,
  month: number,
  year: number
) {
  return await this.attendanceRecordRepo
    .createQueryBuilder("record")
    .leftJoinAndSelect(
      "record.attendanceSession",
      "attendanceSession"
    )
    .leftJoinAndSelect("record.student", "student")
    .where("student.id = :studentId", { studentId })
    .andWhere("MONTH(attendanceSession.date) = :month", { month })
    .andWhere("YEAR(attendanceSession.date) = :year", { year })
    .getMany();
}

async getSubjectWiseAttendance(studentId: number) {
  return await this.attendanceRecordRepo
    .createQueryBuilder("record")
    .leftJoinAndSelect(
      "record.attendanceSession",
      "attendanceSession"
    )
    .leftJoinAndSelect("record.student", "student")
    .where("student.id = :studentId", { studentId })
    .getMany();
}


async getAttendanceHistory() {
  return await this.attendanceSessionRepo.find({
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


async findSessionById(id: number) {
  return await this.attendanceSessionRepo.findOne({
    where: { id },
    relations: ["teacher"],
  });
}

async updateAttendanceRecords(
  sessionId: number,
  records: any[]
) {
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


async getAttendanceSessionDetails(
  sessionId: number
) {
  return await this.attendanceRecordRepo.find({
    where: {
      attendanceSession: {
        id: sessionId,
      },
    },
    relations: [
      "student",
      "student.user",
    ],
  });
}


}