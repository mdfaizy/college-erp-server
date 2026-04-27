// import { Request, Response } from "express";
// import { AttendanceService } from "./attendance.service";
// import { AuthRequest } from "../../types/authRequest";
// const service = new AttendanceService();

// export class AttendanceController {
//   async mark(req: AuthRequest, res: Response) {
//     try {
//       const result = await service.markAttendance(req.body,req.user );

//       res.status(201).json(result);
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   }

//   async studentReport(req: Request, res: Response) {
//     try {
//       const studentId = Number(req.params.studentId);

//       const result =
//         await service.getStudentAttendance(studentId);

//       res.json(result);
//     } catch (error: any) {
//       res.status(400).json({
//         message: error.message,
//       });
//     }
//   }

//   async defaulters(req: Request, res: Response) {
//     try {
//       const result = await service.getDefaulters(req.user);

//       res.json(result);
//     } catch (error: any) {
//       res.status(400).json({
//         message: error.message,
//       });
//     }
//   }

// //   async myAttendance(req: any, res: Response) {
// //   try {
// //     const userId = req.user.id;

// //     const result =
// //       await service.getStudentAttendance(userId);

// //     res.json(result);
// //   } catch (error: any) {
// //     res.status(400).json({
// //       message: error.message,
// //     });
// //   }
// // }

// // attendance.controller.ts
// async myAttendance(req: any, res: Response) {
//   try {
//     const user = req.user;

//     // ✅ STUDENT
//     if (user.roles?.[0]?.role?.name === "STUDENT") {
//       const studentId = user.studentId;

//       if (!studentId) {
//         throw new Error("Student not linked");
//       }

//       const data =
//         await service.getStudentAttendance(studentId);

//       return res.json({
//         success: true,
//         data,
//       });
//     }

//     // ❌ others not allowed
//     return res.status(403).json({
//       success: false,
//       message: "Access denied",
//     });

//   } catch (err: any) {
//     res.status(400).json({
//       message: err.message,
//     });
//   }
// }


// async monthly(req: Request, res: Response) {
//   try {
//     const studentId = Number(req.query.studentId);
//     const month = Number(req.query.month);
//     const year = Number(req.query.year);

//     const result =
//       await service.getMonthlyAttendance(
//         studentId,
//         month,
//         year,
//           req.user,
//       );

//     res.json(result);
//   } catch (error: any) {
//     res.status(400).json({
//       message: error.message,
//     });
//   }
// }

// async subjectWise(req: Request, res: Response) {
//   try {
//     const studentId = Number(req.params.studentId);

//     const result =
//       await service.getSubjectWiseAttendance(
//         studentId,
//           req.user 
//       );

//     res.json(result);
//   } catch (error: any) {
//     res.status(400).json({
//       message: error.message,
//     });
//   }
// }


// async history(req: Request, res: Response) {
//   try {
//     const result =
//       await service.getAttendanceHistory(req.user);;

//     res.json(result);
//   } catch (error: any) {
//     res.status(400).json({
//       message: error.message,
//     });
//   }
// }

// async update(req: any, res: Response) {
//   try {
//     const teacherId = req.user.id;

//     const result =
//       await service.updateAttendance(
//         Number(req.params.sessionId),
//         teacherId,
//         req.body.records,
//         req.user 
//       );

//     res.json(result);
//   } catch (error: any) {
//     res.status(400).json({
//       message: error.message,
//     });
//   }
// }
// async getSessionDetails(
//   req: Request,
//   res: Response
// ) {
//   try {
//     const result =
//       await service.getAttendanceSessionDetails(
//         Number(req.params.id)
//       );

//     res.json(result);
//   } catch (error: any) {
//     res.status(400).json({
//       message: error.message,
//     });
//   }
// }

// }

import { Response } from "express";
import { AttendanceService } from "./attendance.service";
import { AuthRequest } from "../../types/authRequest";

const service = new AttendanceService();

export class AttendanceController {

  // ✅ MARK
  async mark(req: AuthRequest, res: Response) {
    try {
      const result = await service.markAttendance(
        req.body,
        req.user
      );

      res.status(201).json(result);

    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ STUDENT REPORT
  async studentReport(req: AuthRequest, res: Response) {
    try {
      const studentId = Number(req.params.studentId);

      const result =
        await service.getStudentAttendance(
          studentId,
          req.user // 🔥 FIX
        );

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  // ✅ DEFAULTERS
  async defaulters(req: AuthRequest, res: Response) {
    try {
      const result =
        await service.getDefaulters(req.user);

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  // ✅ MY ATTENDANCE (STUDENT ONLY)
  async myAttendance(req: AuthRequest, res: Response) {
    try {
      const user = req.user;

      if (user.roles?.[0]?.role?.name === "STUDENT") {

        if (!user.studentId) {
          throw new Error("Student not linked");
        }

        const data =
          await service.getStudentAttendance(
            user.studentId,
            req.user // 🔥 FIX
          );

        return res.json({
          success: true,
          data,
        });
      }

      return res.status(403).json({
        success: false,
        message: "Access denied",
      });

    } catch (err: any) {
      res.status(400).json({
        message: err.message,
      });
    }
  }

  // ✅ MONTHLY
  async monthly(req: AuthRequest, res: Response) {
    try {
      const studentId = Number(req.query.studentId);
      const month = Number(req.query.month);
      const year = Number(req.query.year);

      const result =
        await service.getMonthlyAttendance(
          studentId,
          month,
          year,
          req.user // 🔥 FIX
        );

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  // ✅ SUBJECT WISE
  async subjectWise(req: AuthRequest, res: Response) {
    try {
      const studentId = Number(req.params.studentId);

      const result =
        await service.getSubjectWiseAttendance(
          studentId,
          req.user // 🔥 FIX
        );

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  // ✅ HISTORY
  async history(req: AuthRequest, res: Response) {
    try {
      const result =
        await service.getAttendanceHistory(
          req.user // 🔥 FIX
        );

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  // ✅ UPDATE
  async update(req: AuthRequest, res: Response) {
    try {
      const teacherId = req.user.id;

      const result =
        await service.updateAttendance(
          Number(req.params.sessionId),
          teacherId,
          req.body.records,
          req.user // 🔥 FIX
        );

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  // ✅ SESSION DETAILS
  async getSessionDetails(req: AuthRequest, res: Response) {
    try {
      const result =
        await service.getAttendanceSessionDetails(
          Number(req.params.id),
          req.user // 🔥 FIX
        );

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }
}