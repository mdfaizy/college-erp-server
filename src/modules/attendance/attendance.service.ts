import { AttendanceRepository } from "./attendance.repository";
import { MarkAttendanceDto } from "./dto/markAttendance.dto";
import { Teacher } from "../teacher/teacher.entity";
import { Semester } from "../semester/semester.entity";
import { Session } from "../session/session.entity";
import { Student } from "../student/student.entity";
import { Subject } from "../subject/subject.entity";
export class AttendanceService {
  private attendanceRepository = new AttendanceRepository();

  async markAttendance(data: MarkAttendanceDto) {

    if (
  !data.period ||
  isNaN(Number(data.period))
) {
  throw new Error(
    "Period is required"
  );
}
     const attendanceDate =
    data.date ||
    new Date().toLocaleDateString("en-CA");
    const existing =
      await this.attendanceRepository.findExistingAttendanceSession(
        attendanceDate,
        data.period,
        data.subjectId
      );

    if (existing) {
      throw new Error("Attendance already marked for this lecture");
    }

    const savedSession =
      await this.attendanceRepository.createAttendanceSession({
        subject: {
      id: data.subjectId,
    } as Subject,
        // date: data.date,

          
        date: attendanceDate,
        period: data.period,
        teacher: { id: data.teacherId } as Teacher,
        semester: { id: data.semesterId } as Semester,
        session: { id: data.sessionId } as Session,
      });

    await this.attendanceRepository.createAttendanceRecords(
      data.records.map((record) => ({
        student: { id: record.studentId } as Student,
        attendanceSession: savedSession,
        status: record.status,
      }))
    );

    return {
      success: true,
      message: "Attendance marked successfully",
    };
  }


  async updateAttendance(
  sessionId: number,
  teacherId: number,
  records: any[]
) {
  const session =
    await this.attendanceRepository.findSessionById(
      sessionId
    );

  if (!session) {
    throw new Error("Attendance not found");
  }

  // Only Same Teacher
  if (session.teacher.id !== teacherId) {
    throw new Error(
      "You can edit only your own attendance"
    );
  }

  const today = new Date()
    .toISOString()
    .split("T")[0];

  // Only Same Day
  if (session.date !== today) {
    throw new Error(
      "Attendance can only be edited on same day"
    );
  }

  await this.attendanceRepository.updateAttendanceRecords(
    sessionId,
    records
  );

  return {
    success: true,
    message:
      "Attendance updated successfully",
  };
}

async getAttendanceSessionDetails(
  sessionId: number
) {
  return await this.attendanceRepository.getAttendanceSessionDetails(
    sessionId
  );
}
  async getStudentAttendance(studentId: number) {
    const records =
      await this.attendanceRepository.getAttendanceByStudent(
        studentId
      );

    const total = records.length;
    const present = records.filter(
      (r) => r.status === "present"
    ).length;

    return {
      totalClasses: total,
      present,
      absent: total - present,
      percentage:
        total === 0
          ? 0
          : ((present / total) * 100).toFixed(2),
      records,
    };
  }

  async getDefaulters() {
    const records =
      await this.attendanceRepository.getAllAttendanceRecords();

    const studentMap: any = {};

    records.forEach((r) => {
      const id = r.student.id;

      if (!studentMap[id]) {
        studentMap[id] = {
          student: r.student,
          total: 0,
          present: 0,
        };
      }

      studentMap[id].total++;

      if (r.status === "present") {
        studentMap[id].present++;
      }
    });

    return Object.values(studentMap).filter((student: any) => {
      return (student.present / student.total) * 100 < 75;
    });
  }

  async getMonthlyAttendance(
  studentId: number,
  month: number,
  year: number
) {
  const records =
    await this.attendanceRepository.getMonthlyAttendance(
      studentId,
      month,
      year
    );

  const total = records.length;

  const present = records.filter(
    (r) => r.status === "present"
  ).length;

  return {
    month,
    year,
    totalClasses: total,
    present,
    absent: total - present,
    percentage:
      total === 0
        ? 0
        : ((present / total) * 100).toFixed(2),
    records,
  };
}

// async getSubjectWiseAttendance(studentId: number) {
//   const records =
//     await this.attendanceRepository.getSubjectWiseAttendance(
//       studentId
//     );

//   const subjectMap: any = {};

//   records.forEach((record) => {
//     const subject =
//       record.attendanceSession.subject;

//     if (!subjectMap[subject]) {
//       subjectMap[subject] = {
//         subject,
//         total: 0,
//         present: 0,
//       };
//     }

//     subjectMap[subject].total++;

//     if (record.status === "present") {
//       subjectMap[subject].present++;
//     }
//   });

//   return Object.values(subjectMap).map(
//     (item: any) => ({
//       ...item,
//       absent: item.total - item.present,
//       percentage: (
//         (item.present / item.total) *
//         100
//       ).toFixed(2),
//     })
//   );
// }

async getSubjectWiseAttendance(
  studentId: number
) {
  const records =
    await this.attendanceRepository.getSubjectWiseAttendance(
      studentId
    );

  const subjectMap: any = {};

  records.forEach((record) => {
    const subjectName =
      record.attendanceSession.subject?.name;

    if (!subjectName) return;

    if (!subjectMap[subjectName]) {
      subjectMap[subjectName] = {
        subject: subjectName,
        total: 0,
        present: 0,
      };
    }

    subjectMap[subjectName].total++;

    if (record.status === "present") {
      subjectMap[subjectName].present++;
    }
  });

  return Object.values(subjectMap).map(
    (item: any) => ({
      ...item,
      absent: item.total - item.present,
      percentage: (
        (item.present / item.total) *
        100
      ).toFixed(2),
    })
  );
}


async getAttendanceHistory() {
  const sessions =
    await this.attendanceRepository.getAttendanceHistory();

  return sessions.map((session) => {
    const totalStudents = session.records.length;

    const presentCount =
      session.records.filter(
        (r) => r.status === "present"
      ).length;

    return {
      id: session.id,
      date: session.date,
      period: session.period,
      subject: session.subject,
      semester: session.semester?.number,
      totalStudents,
      presentCount,
      absentCount:
        totalStudents - presentCount,
    };
  });
}
}