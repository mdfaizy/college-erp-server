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
  const data = await service.getCourses(req.user); // 🔥 PASS USER
  res.json(data);
}

async getById(req: AuthRequest, res: Response) {
    try {
      const data = await service.getCourseById(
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
      const data = await service.updateCourse(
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
      const data = await service.toggleCourse(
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
      await service.deleteCourse(
        Number(req.params.id),
        req.user
      );

      res.json({
        message: "Course deleted successfully",
      });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }
  
}