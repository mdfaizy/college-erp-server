// import { Request, Response } from "express";
// import { CourseService } from "./course.service";

// const service = new CourseService();

// export class CourseController {

//   async create(req: Request, res: Response) {
//     const data = await service.createCourse(req.body, req.user);
//     res.json(data);
//   }

//   async getAll(req: Request, res: Response) {
//     const data = await service.getCourses();
//     res.json(data);
//   }
// }

import { Response } from "express";
import { CourseService } from "./course.service";
import { AuthRequest } from "../../types/authRequest";

const service = new CourseService();

export class CourseController {

  async create(req: AuthRequest, res: Response) {
    const data = await service.createCourse(req.body, req.user);
    res.json(data);
  }

  async getAll(req: AuthRequest, res: Response) {
    const data = await service.getCourses();
    res.json(data);
  }
}