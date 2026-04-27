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
  try {
    const data = await service.getAll(req.user);

    res.json({
      success: true,
      data,
    });

  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
}
 // ✅ GET BY ID
  async getById(req: AuthRequest, res: Response) {
    try {
      const data = await service.getById(
        Number(req.params.id),
        req.user
      );

      res.json(data);

    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  // ✅ UPDATE
  async update(req: AuthRequest, res: Response) {
    try {
      const data = await service.update(
        Number(req.params.id),
        req.body,
        req.user
      );

      res.json(data);

    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // ✅ TOGGLE
  async toggle(req: AuthRequest, res: Response) {
    try {
      const data = await service.toggle(
        Number(req.params.id),
        req.user
      );

      res.json(data);

    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }

  // ✅ DELETE
  async delete(req: AuthRequest, res: Response) {
    try {
      await service.delete(
        Number(req.params.id),
        req.user
      );

      res.json({
        message: "Session deleted successfully",
      });

    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}