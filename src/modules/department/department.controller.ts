// import { Request, Response } from "express";
// import { DepartmentService } from "./department.service";

// const service = new DepartmentService();

// export class DepartmentController {

//   async create(req: Request, res: Response) {
//     const data = await service.create(req.body);
//     res.json(data);
//   }

//   async getAll(req: Request, res: Response) {
//     const data = await service.getAll();
//     res.json(data);
//   }
// }

import { Response } from "express";
import { DepartmentService } from "./department.service";
import { AuthRequest } from "../../types/authRequest";

const service = new DepartmentService();

export class DepartmentController {

  // ✅ CREATE
  async create(req: AuthRequest, res: Response) {
    try {
      const data = await service.create(req.body, req.user);

      res.status(201).json(data);

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  // ✅ GET ALL
  // async getAll(req: AuthRequest, res: Response) {
  //   const data = await service.getAll(req.user);
  //   res.json(data);
  // }
  async getAll(req: AuthRequest, res: Response) {
  try {
    const data = await service.getAll(req.user); // ✅ PASS USER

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

    } catch (err: any) {
      res.status(404).json({ message: err.message });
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

    } catch (err: any) {
      res.status(400).json({ message: err.message });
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

    } catch (err: any) {
      res.status(400).json({ message: err.message });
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
        message: "Department deleted successfully",
      });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }
}