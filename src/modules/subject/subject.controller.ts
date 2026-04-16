import { Request, Response } from "express";
import { SubjectService } from "./subject.service";

const service = new SubjectService();

export class SubjectController {
  async create(
    req: Request,
    res: Response
  ) {
    try {
      const result =
        await service.createSubject(
          req.body
        );

      res.status(201).json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAll(
    req: Request,
    res: Response
  ) {
    try {
      const semesterId = Number(
        req.query.semesterId
      );

      const result = semesterId
        ? await service.getSubjectsBySemester(
            semesterId
          )
        : await service.getAllSubjects();

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getById(
    req: Request,
    res: Response
  ) {
    try {
      const result =
        await service.getSubjectById(
          Number(req.params.id)
        );

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  async update(
    req: Request,
    res: Response
  ) {
    try {
      const result =
        await service.updateSubject(
          Number(req.params.id),
          req.body
        );

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async delete(
    req: Request,
    res: Response
  ) {
    try {
      await service.deleteSubject(
        Number(req.params.id)
      );

      res.json({
        success: true,
        message:
          "Subject deleted successfully",
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}