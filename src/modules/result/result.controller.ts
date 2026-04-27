import { Request, Response } from "express";
import { ResultService } from "./result.service";
import { AuthRequest } from "../../types/authRequest";


export class ResultController {
  private service =
    new ResultService();

  createExam = async (
    req: Request,
    res: Response
  ) => {
    const data =
      await this.service.createExam(
        req.body
      );

    res.json({
      success: true,
      data,
    });
  };

  submitResult = async (
    req: Request,
    res: Response
  ) => {
    const data =
      await this.service.submitResult(
        req.body
      );

    res.json({
      success: true,
      data,
    });
  };

  getResultList = async (
  req: AuthRequest,
  res: Response
) => {
  const semesterId = Number(
    req.query.semester
  );

  const examId = req.query.examId
    ? Number(req.query.examId)
    : undefined;

  const data =
    await this.service.getResultList(
      semesterId,
      req.user, 
      examId
    );

  res.json({
    success: true,
    data,
  });
};
  getExamsBySemester =
    async (
      req: Request,
      res: Response
    ) => {
      const data =
        await this.service.getExamsBySemester(
          Number(
            req.params.semester
          )
        );

      res.json({
        success: true,
        data,
      });
    };

  getSemesterResults =
    async (
      req: Request,
      res: Response
    ) => {
      const data =
        await this.service.getSemesterResults(
          Number(
            req.params.studentId
          ),
          Number(
            req.params.semester
          )
        );

      res.json({
        success: true,
        data,
      });
    };

  getExamStats = async (
    req: Request,
    res: Response
  ) => {
    const data =
      await this.service.getExamCountPerSubject(
        Number(
          req.params.semester
        )
      );

    res.json({
      success: true,
      data,
    });
  };

  getMyResult = async (req: any, res: Response) => {
  try {
    const studentId = req.user.student?.id;

    const semester = Number(req.params.semester);

    const data = await this.service.getMyResult(
      studentId,
      semester
    );

    res.json({
      success: true,
      data,
    });

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};


}