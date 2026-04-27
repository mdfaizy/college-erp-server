import { Request, Response } from "express";
import { SubjectService } from "./subject.service";
import { AuthRequest } from "../../types/authRequest";

const service = new SubjectService();

export class SubjectController {
  async create(
    req: AuthRequest,
    res: Response
  ) {
    try {
      const result =
        await service.createSubject(req.body, req.user);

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
    req: AuthRequest,
    res: Response
  ) {
    try {
      const semesterId = Number(
        req.query.semesterId
      );

   const result = semesterId
  ? await service.getSubjectsBySemester(
      semesterId,
      req.user
    )
  : await service.getAllSubjects(req.user);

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
    req: AuthRequest,
    res: Response
  ) {
    try {
      const result =
       await service.getSubjectById(
  Number(req.params.id),
  req.user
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
    req: AuthRequest,
    res: Response
  ) {
    try {
      const result =
        await service.updateSubject(
  Number(req.params.id),
  req.body,
  req.user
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
    req: AuthRequest,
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