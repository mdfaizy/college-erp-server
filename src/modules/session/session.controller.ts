import { Response } from "express";
import { SessionService } from "./session.service";
import { AuthRequest } from "../../types/authRequest";

const service = new SessionService();

export class SessionController {

  async create(req: AuthRequest, res: Response) {
    try {
      const data = await service.create(req.body, req.user);

      res.json({
        message: "Session Created Successfully",
        data
      });

    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  async getAll(req: AuthRequest, res: Response) {
    const data = await service.getAll();
    res.json(data);
  }
}