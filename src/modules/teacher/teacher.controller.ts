import { Response } from "express";
import { TeacherService } from "./teacher.service";
import { AuthRequest } from "../../types/authRequest";

const teacherService = new TeacherService();

export class TeacherController {
  async create(req: AuthRequest, res: Response) {
    try {
      const teacher =
        await teacherService.createTeacher(
          req.body,
          req.user
        );

      res.status(201).json(teacher);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  async getAll(req: AuthRequest, res: Response) {
    try {
      const teachers =await teacherService.getAllTeachers(req.user);

      res.json(teachers);

    } catch (error: any) {
      res.status(500).json({
        message: error.message,
      });
    }
  }

  async getById(req: AuthRequest, res: Response) {
    try {
      const teacher =await teacherService.getTeacherById(
  Number(req.params.id),
  req.user
);

      res.json(teacher);

    } catch (error: any) {
      res.status(404).json({
        message: error.message,
      });
    }
  }

  async update(req: AuthRequest, res: Response) {
    try {
      const teacher =
        await teacherService.updateTeacher(
  Number(req.params.id),
  req.body,
  req.user
);

      res.json(teacher);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      const result =
        await teacherService.deleteTeacher(
  Number(req.params.id),
  req.user
);

      res.json(result);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }
}