import { Request, Response } from "express";
import { AttendanceService } from "./attendance.service";

const service = new AttendanceService();

export class AttendanceController {
  async mark(req: Request, res: Response) {
    try {
      const result = await service.markAttendance(req.body);

      res.status(201).json(result);
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async studentReport(req: Request, res: Response) {
    try {
      const studentId = Number(req.params.studentId);

      const result =
        await service.getStudentAttendance(studentId);

      res.json(result);
    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  async defaulters(req: Request, res: Response) {
    try {
      const result = await service.getDefaulters();

      res.json(result);
    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  async myAttendance(req: any, res: Response) {
  try {
    const userId = req.user.id;

    const result =
      await service.getStudentAttendance(userId);

    res.json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}


async monthly(req: Request, res: Response) {
  try {
    const studentId = Number(req.query.studentId);
    const month = Number(req.query.month);
    const year = Number(req.query.year);

    const result =
      await service.getMonthlyAttendance(
        studentId,
        month,
        year
      );

    res.json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}

async subjectWise(req: Request, res: Response) {
  try {
    const studentId = Number(req.params.studentId);

    const result =
      await service.getSubjectWiseAttendance(
        studentId
      );

    res.json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}


async history(req: Request, res: Response) {
  try {
    const result =
      await service.getAttendanceHistory();

    res.json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}

async update(req: any, res: Response) {
  try {
    const teacherId = req.user.id;

    const result =
      await service.updateAttendance(
        Number(req.params.sessionId),
        teacherId,
        req.body.records
      );

    res.json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}
async getSessionDetails(
  req: Request,
  res: Response
) {
  try {
    const result =
      await service.getAttendanceSessionDetails(
        Number(req.params.id)
      );

    res.json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}

}