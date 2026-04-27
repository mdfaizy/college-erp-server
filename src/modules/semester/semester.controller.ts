// import { Response } from "express";
// import { SemesterService } from "./semester.service";
// import { AuthRequest } from "../../types/authRequest";

// const service = new SemesterService();

// export class SemesterController {

//   async create(req: AuthRequest, res: Response) {
//     const data = await service.create(req.body, req.user);
//     res.json(data);
//   }

//   async getAll(req: AuthRequest, res: Response) {
//     const data = await service.getAll();
//     res.json(data);
//   }
// }

import { Request, Response } from "express";
import { SemesterService } from "./semester.service";

const service = new SemesterService();

export class SemesterController {

  create = async (req: any, res: Response) => {
    try {
      const data = await service.create(req.body, req.user);

      res.status(201).json({
        success: true,
        data,
      });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };

  getAll = async (req: any, res: Response) => {
    try {
      const data = await service.getAll(req.user);

      res.json({
        success: true,
        data,
      });

    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  };
}