import { Request, Response } from "express";
import { DepartmentService } from "./department.service";

const service = new DepartmentService();

export class DepartmentController {

  async create(req: Request, res: Response) {
    const data = await service.create(req.body);
    res.json(data);
  }

  async getAll(req: Request, res: Response) {
    const data = await service.getAll();
    res.json(data);
  }
}