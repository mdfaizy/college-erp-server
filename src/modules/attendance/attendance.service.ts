// // import { AttendanceRepository } from "./attendance.repository";
// // import { MarkAttendanceDto } from "./dto/markAttendance.dto";
// // import { Teacher } from "../teacher/teacher.entity";
// // import { Semester } from "../semester/semester.entity";
// // import { Session } from "../session/session.entity";
// // import { Student } from "../student/student.entity";
// // import { Subject } from "../subject/subject.entity";
// // export class AttendanceService {
// //   private attendanceRepository = new AttendanceRepository();

// //   async markAttendance(data: MarkAttendanceDto) {

// //     if (
// //   !data.period ||
// //   isNaN(Number(data.period))
// // ) {
// //   throw new Error(
// //     "Period is required"
// //   );
// // }
// //      const attendanceDate =
// //     data.date ||
// //     new Date().toLocaleDateString("en-CA");
// //     const existing =
// //       await this.attendanceRepository.findExistingAttendanceSession(
// //         attendanceDate,
// //         data.period,
// //         data.subjectId
// //       );

// //     if (existing) {
// //       throw new Error("Attendance already marked for this lecture");
// //     }

// //     const savedSession =
// //       await this.attendanceRepository.createAttendanceSession({
// //         subject: {
// //       id: data.subjectId,
// //     } as Subject,
// //         // date: data.date,

          
// //         date: attendanceDate,
// //         period: data.period,
// //         teacher: { id: data.teacherId } as Teacher,
// //         semester: { id: data.semesterId } as Semester,
// //         session: { id: data.sessionId } as Session,
// //       });

// //     await this.attendanceRepository.createAttendanceRecords(
// //       data.records.map((record) => ({
// //         student: { id: record.studentId } as Student,
// //         attendanceSession: savedSession,
// //         status: record.status,
// //       }))
// //     );

// //     return {
// //       success: true,
// //       message: "Attendance marked successfully",
// //     };
// //   }


// //   async updateAttendance(
// //   sessionId: number,
// //   teacherId: number,
// //   records: any[]
// // ) {
// //   const session =
// //     await this.attendanceRepository.findSessionById(
// //       sessionId
// //     );

// //   if (!session) {
// //     throw new Error("Attendance not found");
// //   }

// //   // Only Same Teacher
// //   if (session.teacher.id !== teacherId) {
// //     throw new Error(
// //       "You can edit only your own attendance"
// //     );
// //   }

// //   const today = new Date()
// //     .toISOString()
// //     .split("T")[0];

// //   // Only Same Day
// //   if (session.date !== today) {
// //     throw new Error(
// //       "Attendance can only be edited on same day"
// //     );
// //   }

// //   await this.attendanceRepository.updateAttendanceRecords(
// //     sessionId,
// //     records
// //   );

// //   return {
// //     success: true,
// //     message:
// //       "Attendance updated successfully",
// //   };
// // }

// // async getAttendanceSessionDetails(
// //   sessionId: number
// // ) {
// //   return await this.attendanceRepository.getAttendanceSessionDetails(
// //     sessionId
// //   );
// // }
// //   async getStudentAttendance(studentId: number) {
// //     const records =
// //       await this.attendanceRepository.getAttendanceByStudent(
// //         studentId
// //       );

// //     const total = records.length;
// //     const present = records.filter(
// //       (r) => r.status === "present"
// //     ).length;

// //     return {
// //       totalClasses: total,
// //       present,
// //       absent: total - present,
// //       percentage:
// //         total === 0
// //           ? 0
// //           : ((present / total) * 100).toFixed(2),
// //       records,
// //     };
// //   }

// //   async getDefaulters() {
// //     const records =
// //       await this.attendanceRepository.getAllAttendanceRecords();

// //     const studentMap: any = {};

// //     records.forEach((r) => {
// //       const id = r.student.id;

// //       if (!studentMap[id]) {
// //         studentMap[id] = {
// //           student: r.student,
// //           total: 0,
// //           present: 0,
// //         };
// //       }

// //       studentMap[id].total++;

// //       if (r.status === "present") {
// //         studentMap[id].present++;
// //       }
// //     });

// //     return Object.values(studentMap).filter((student: any) => {
// //       return (student.present / student.total) * 100 < 75;
// //     });
// //   }

// //   async getMonthlyAttendance(
// //   studentId: number,
// //   month: number,
// //   year: number
// // ) {
// //   const records =
// //     await this.attendanceRepository.getMonthlyAttendance(
// //       studentId,
// //       month,
// //       year
// //     );

// //   const total = records.length;

// //   const present = records.filter(
// //     (r) => r.status === "present"
// //   ).length;

// //   return {
// //     month,
// //     year,
// //     totalClasses: total,
// //     present,
// //     absent: total - present,
// //     percentage:
// //       total === 0
// //         ? 0
// //         : ((present / total) * 100).toFixed(2),
// //     records,
// //   };
// // }

// // // async getSubjectWiseAttendance(studentId: number) {
// // //   const records =
// // //     await this.attendanceRepository.getSubjectWiseAttendance(
// // //       studentId
// // //     );

// // //   const subjectMap: any = {};

// // //   records.forEach((record) => {
// // //     const subject =
// // //       record.attendanceSession.subject;

// // //     if (!subjectMap[subject]) {
// // //       subjectMap[subject] = {
// // //         subject,
// // //         total: 0,
// // //         present: 0,
// // //       };
// // //     }

// // //     subjectMap[subject].total++;

// // //     if (record.status === "present") {
// // //       subjectMap[subject].present++;
// // //     }
// // //   });

// // //   return Object.values(subjectMap).map(
// // //     (item: any) => ({
// // //       ...item,
// // //       absent: item.total - item.present,
// // //       percentage: (
// // //         (item.present / item.total) *
// // //         100
// // //       ).toFixed(2),
// // //     })
// // //   );
// // // }

// // async getSubjectWiseAttendance(
// //   studentId: number
// // ) {
// //   const records =
// //     await this.attendanceRepository.getSubjectWiseAttendance(
// //       studentId
// //     );

// //   const subjectMap: any = {};

// //   records.forEach((record) => {
// //     const subjectName =
// //       record.attendanceSession.subject?.name;

// //     if (!subjectName) return;

// //     if (!subjectMap[subjectName]) {
// //       subjectMap[subjectName] = {
// //         subject: subjectName,
// //         total: 0,
// //         present: 0,
// //       };
// //     }

// //     subjectMap[subjectName].total++;

// //     if (record.status === "present") {
// //       subjectMap[subjectName].present++;
// //     }
// //   });

// //   return Object.values(subjectMap).map(
// //     (item: any) => ({
// //       ...item,
// //       absent: item.total - item.present,
// //       percentage: (
// //         (item.present / item.total) *
// //         100
// //       ).toFixed(2),
// //     })
// //   );
// // }


// // async getAttendanceHistory() {
// //   const sessions =
// //     await this.attendanceRepository.getAttendanceHistory();

// //   return sessions.map((session) => {
// //     const totalStudents = session.records.length;

// //     const presentCount =
// //       session.records.filter(
// //         (r) => r.status === "present"
// //       ).length;

// //     return {
// //       id: session.id,
// //       date: session.date,
// //       period: session.period,
// //       subject: session.subject,
// //       semester: session.semester?.number,
// //       totalStudents,
// //       presentCount,
// //       absentCount:
// //         totalStudents - presentCount,
// //     };
// //   });
// // }
// // }



// import { AttendanceRepository } from "./attendance.repository";
// import { MarkAttendanceDto } from "./dto/markAttendance.dto";
// import { Teacher } from "../teacher/teacher.entity";
// import { Semester } from "../semester/semester.entity";
// import { Session } from "../session/session.entity";
// import { Student } from "../student/student.entity";
// import { Subject } from "../subject/subject.entity";

// export class AttendanceService {
//   private attendanceRepository =
//     new AttendanceRepository();

//   async markAttendance(
//     data: MarkAttendanceDto
//   ) {
//     if (!data.period) {
//       throw new Error(
//         "Period is required"
//       );
//     }

//     if (
//       !data.records?.length
//     ) {
//       throw new Error(
//         "Attendance records required"
//       );
//     }

//     const attendanceDate =
//       data.date ||
//       new Date()
//         .toISOString()
//         .split("T")[0];

//     const existing =
//       await this.attendanceRepository.findExistingAttendanceSession(
//         attendanceDate,
//         data.period,
//         data.subjectId
//       );

//     if (existing) {
//       throw new Error(
//         "Attendance already marked for this lecture"
//       );
//     }

//     const session =
//       await this.attendanceRepository.createAttendanceSession(
//         {
//           subject: {
//             id: data.subjectId,
//           } as Subject,
//           teacher: {
//             id: data.teacherId,
//           } as Teacher,
//           semester: {
//             id: data.semesterId,
//           } as Semester,
//           session: {
//             id: data.sessionId,
//           } as Session,
//           date: attendanceDate,
//           period: data.period,
//         }
//       );

//     await this.attendanceRepository.createAttendanceRecords(
//       data.records.map(
//         (record) => ({
//           student: {
//             id: record.studentId,
//           } as Student,
//           attendanceSession:
//             session,
//           status:
//             record.status,
//         })
//       )
//     );

//     return {
//       success: true,
//       message:
//         "Attendance marked successfully",
//     };
//   }

//   async getStudentAttendance(
//     studentId: number
//   ) {
//     const records =
//       await this.attendanceRepository.getAttendanceByStudent(
//         studentId,
//         user 
//       );

//     const total =
//       records.length;

//     const present =
//       records.filter(
//         (r) =>
//           r.status ===
//           "present"
//       ).length;

//     return {
//       totalClasses:
//         total,
//       present,
//       absent:
//         total -
//         present,
//       percentage:
//         total === 0
//           ? 0
//           : (
//               (present /
//                 total) *
//               100
//             ).toFixed(2),
//       shortAttendance:
//         total > 0 &&
//         (present /
//           total) *
//           100 <
//           75,
//       records,
//     };
//   }

//   async getDefaulters() {
//     const records =
//       await this.attendanceRepository.getAllAttendanceRecords(user);

//     const map: any = {};

//     records.forEach(
//       (record) => {
//         const studentId =
//           record.student.id;

//         if (
//           !map[
//             studentId
//           ]
//         ) {
//           map[
//             studentId
//           ] = {
//             student:
//               record.student,
//             total: 0,
//             present: 0,
//           };
//         }

//         map[
//           studentId
//         ].total++;

//         if (
//           record.status ===
//           "present"
//         ) {
//           map[
//             studentId
//           ].present++;
//         }
//       }
//     );

//     return Object.values(
//       map
//     )
//       .map(
//         (
//           item: any
//         ) => ({
//           ...item,
//           percentage:
//             (
//               (item.present /
//                 item.total) *
//               100
//             ).toFixed(
//               2
//             ),
//         })
//       )
//       .filter(
//         (
//           item: any
//         ) =>
//           Number(
//             item.percentage
//           ) < 75
//       );
//   }

//   async getMonthlyAttendance(
//     studentId: number,
//     month: number,
//     year: number
//   ) {
//     const records =
//       await this.attendanceRepository.getMonthlyAttendance(
//         studentId,
//         month,
//         year,
//         user 
//       );

//     const total =
//       records.length;

//     const present =
//       records.filter(
//         (r) =>
//           r.status ===
//           "present"
//       ).length;

//     return {
//       month,
//       year,
//       totalClasses:
//         total,
//       present,
//       absent:
//         total -
//         present,
//       percentage:
//         total === 0
//           ? 0
//           : (
//               (present /
//                 total) *
//               100
//             ).toFixed(2),
//       records,
//     };
//   }

//   async getSubjectWiseAttendance(
//     studentId: number
//   ) {
//     const records =
//       await this.attendanceRepository.getSubjectWiseAttendance(
//         studentId,
//         user 
//       );

//     const map: any = {};

//     records.forEach(
//       (record) => {
//         const subject =
//           record
//             .attendanceSession
//             .subject;

//         if (
//           !subject
//         )
//           return;

//         if (
//           !map[
//             subject.id
//           ]
//         ) {
//           map[
//             subject.id
//           ] = {
//             subjectId:
//               subject.id,
//             subjectName:
//               subject.name,
//             total: 0,
//             present: 0,
//           };
//         }

//         map[
//           subject.id
//         ].total++;

//         if (
//           record.status ===
//           "present"
//         ) {
//           map[
//             subject.id
//           ].present++;
//         }
//       }
//     );

//     return Object.values(
//       map
//     ).map(
//       (
//         item: any
//       ) => ({
//         ...item,
//         absent:
//           item.total -
//           item.present,
//         percentage:
//           (
//             (item.present /
//               item.total) *
//             100
//           ).toFixed(
//             2
//           ),
//       })
//     );
//   }

//   async getAttendanceHistory() {
//     const sessions =
//       await this.attendanceRepository.getAttendanceHistory(user );

//     return sessions.map(
//       (session) => {
//         const total =
//           session
//             .records
//             .length;

//         const present =
//           session.records.filter(
//             (
//               r
//             ) =>
//               r.status ===
//               "present"
//           ).length;

//         return {
//           sessionId:
//             session.id,
//           date: session.date,
//           period:
//             session.period,
//           subject:
//             session.subject
//               ?.name,
//           semester:
//             session
//               .semester
//               ?.number,
//           totalStudents:
//             total,
//           present,
//           absent:
//             total -
//             present,
//         };
//       }
//     );
//   }

//   async updateAttendance(
//     sessionId: number,
//     teacherId: number,
//     records: any[]
//   ) {
//     const session =
//       await this.attendanceRepository.findSessionById(
//         sessionId
//       );

//     if (!session) {
//       throw new Error(
//         "Attendance session not found"
//       );
//     }

//     if (
//       session.teacher.id !==
//       teacherId
//     ) {
//       throw new Error(
//         "Unauthorized to edit"
//       );
//     }

//     const today =
//       new Date()
//         .toISOString()
//         .split(
//           "T"
//         )[0];

//     if (
//       session.date !==
//       today
//     ) {
//       throw new Error(
//         "Can edit only same day attendance"
//       );
//     }

//     await this.attendanceRepository.updateAttendanceRecords(
//       sessionId,
//       records
//     );

//     return {
//       success: true,
//       message:
//         "Attendance updated successfully",
//     };
//   }

//   async getAttendanceSessionDetails(
//     sessionId: number
//   ) {
//     return await this.attendanceRepository.getAttendanceSessionDetails(
//       sessionId
//     );
//   }
// }


import { AttendanceRepository } from "./attendance.repository";
import { MarkAttendanceDto } from "./dto/markAttendance.dto";
import { Teacher } from "../teacher/teacher.entity";
import { Semester } from "../semester/semester.entity";
import { Session } from "../session/session.entity";
import { Student } from "../student/student.entity";
import { Subject } from "../subject/subject.entity";
import { AppDataSource } from "../../config/data-source";

export class AttendanceService {
  private attendanceRepository =
    new AttendanceRepository();
private teacherRepo = AppDataSource.getRepository(Teacher);
  // ✅ MARK ATTENDANCE
  async markAttendance(
    data: MarkAttendanceDto,
    user: any // 🔥 ADD
  ) {
    if (!data.period) {
      throw new Error("Period is required");
    }

    if (!data.records?.length) {
      throw new Error("Attendance records required");
    }

    const attendanceDate =
      data.date ||
      new Date().toISOString().split("T")[0];

    const existing =
      await this.attendanceRepository.findExistingAttendanceSession(
        attendanceDate,
        data.period,
        data.subjectId,
        user // 🔥 ADD
      );

    if (existing) {
      throw new Error(
        "Attendance already marked for this lecture"
      );
    }

    // 🔥 IMPORTANT: teacher from token (NOT body)
    // const teacherId = user.id;

    const teacher = await this.teacherRepo.findOne({
  where: { user: { id: user.id } },
});

if (!teacher) {
  throw new Error("Teacher not found");
}


    const session =
      await this.attendanceRepository.createAttendanceSession({
        subject: { id: data.subjectId } as Subject,
        // teacher: { id: teacherId } as Teacher,
         teacher: { id: teacher.id } as Teacher, //
        semester: { id: data.semesterId } as Semester,
        session: { id: data.sessionId } as Session,
        date: attendanceDate,
        period: data.period,
      });

    await this.attendanceRepository.createAttendanceRecords(
      data.records.map((record) => ({
        student: { id: record.studentId } as Student,
        attendanceSession: session,
        status: record.status,
      }))
    );

    return {
      success: true,
      message: "Attendance marked successfully",
    };
  }

  // ✅ STUDENT ATTENDANCE
  async getStudentAttendance(
    studentId: number,
    user: any // 🔥 ADD
  ) {
    const records =
      await this.attendanceRepository.getAttendanceByStudent(
        studentId,
        user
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
      shortAttendance:
        total > 0 &&
        (present / total) * 100 < 75,
      records,
    };
  }

  // ✅ DEFAULTERS
  async getDefaulters(user: any) {
    const records =
      await this.attendanceRepository.getAllAttendanceRecords(
        user
      );

    const map: any = {};

    records.forEach((record) => {
      const id = record.student.id;

      if (!map[id]) {
        map[id] = {
          student: record.student,
          total: 0,
          present: 0,
        };
      }

      map[id].total++;

      if (record.status === "present") {
        map[id].present++;
      }
    });

    return Object.values(map)
      .map((item: any) => ({
        ...item,
        percentage: (
          (item.present / item.total) *
          100
        ).toFixed(2),
      }))
      .filter((item: any) => Number(item.percentage) < 75);
  }

  // ✅ MONTHLY
  async getMonthlyAttendance(
    studentId: number,
    month: number,
    year: number,
    user: any // 🔥 ADD
  ) {
    const records =
      await this.attendanceRepository.getMonthlyAttendance(
        studentId,
        month,
        year,
        user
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

  // ✅ SUBJECT WISE
  async getSubjectWiseAttendance(
    studentId: number,
    user: any // 🔥 ADD
  ) {
    const records =
      await this.attendanceRepository.getSubjectWiseAttendance(
        studentId,
        user
      );

    const map: any = {};

    records.forEach((record) => {
      const subject =
        record.attendanceSession.subject;

      if (!subject) return;

      if (!map[subject.id]) {
        map[subject.id] = {
          subjectId: subject.id,
          subjectName: subject.name,
          total: 0,
          present: 0,
        };
      }

      map[subject.id].total++;

      if (record.status === "present") {
        map[subject.id].present++;
      }
    });

    return Object.values(map).map((item: any) => ({
      ...item,
      absent: item.total - item.present,
      percentage: (
        (item.present / item.total) *
        100
      ).toFixed(2),
    }));
  }

  // ✅ HISTORY
  async getAttendanceHistory(user: any) {
    const sessions =
      await this.attendanceRepository.getAttendanceHistory(
        user
      );

    return sessions.map((session) => {
      const total = session.records.length;
      const present = session.records.filter(
        (r) => r.status === "present"
      ).length;

      return {
        sessionId: session.id,
        date: session.date,
        period: session.period,
        subject: session.subject?.name,
        semester: session.semester?.number,
        totalStudents: total,
        present,
        absent: total - present,
      };
    });
  }

  // ✅ UPDATE
  async updateAttendance(
    sessionId: number,
    teacherId: number,
    records: any[],
    user: any // 🔥 ADD
  ) {
    const session =
      await this.attendanceRepository.findSessionById(
        sessionId,
        user
      );

    if (!session) {
      throw new Error("Not found");
    }

    if (session.teacher.id !== teacherId) {
      throw new Error("Unauthorized");
    }

    const today =
      new Date().toISOString().split("T")[0];

    if (session.date !== today) {
      throw new Error("Only same day edit allowed");
    }

    await this.attendanceRepository.updateAttendanceRecords(
      sessionId,
      records,
      user
    );

    return {
      success: true,
      message: "Updated successfully",
    };
  }

  async getAttendanceSessionDetails(
    sessionId: number,
    user: any
  ) {
    return await this.attendanceRepository.getAttendanceSessionDetails(
      sessionId,
      user
    );
  }
}