import { Response } from "express";
import { SemesterService } from "./semester.service";
import { AuthRequest } from "../../types/authRequest";

const service = new SemesterService();

export class SemesterController {

  async create(req: AuthRequest, res: Response) {
    const data = await service.create(req.body, req.user);
    res.json(data);
  }

  async getAll(req: AuthRequest, res: Response) {
    const data = await service.getAll();
    res.json(data);
  }
}