// import { Request, Response } from "express";
// import { CollegeService } from "./college.service";

// const collegeService = new CollegeService();

// export class CollegeController {

//   // ✅ Get All Colleges
//   async getAll(req: Request, res: Response) {
//     try {
//       const colleges = await collegeService.getAllColleges();

//       return res.json({
//         success: true,
//         data: colleges,
//       });

//     } catch (err: any) {
//       return res.status(500).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Get College By ID
//   async getById(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       if (!id) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid ID",
//         });
//       }

//       const college = await collegeService.getCollegeById(id);

//       return res.json({
//         success: true,
//         data: college,
//       });

//     } catch (err: any) {
//       return res.status(404).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Update College
//   async update(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       const updatedCollege = await collegeService.updateCollege(id, req.body);

//       return res.json({
//         success: true,
//         message: "College updated successfully ✏️",
//         data: updatedCollege,
//       });

//     } catch (err: any) {
//       return res.status(400).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }
// async toggleStatus(req: Request, res: Response) {
//   try {
//     const id = Number(req.params.id);

//     const college =
//       await collegeService.toggleCollegeStatus(id);

//     res.json({
//       success: true,
//       message: "College status updated",
//       data: college,
//     });

//   } catch (err: any) {
//     res.status(400).json({
//       success: false,
//       message: err.message,
//     });
//   }
// }
//   // ✅ Delete College (Soft Delete)
//   async delete(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       await collegeService.deleteCollege(id);

//       return res.json({
//         success: true,
//         message: "College deleted successfully 🗑️",
//       });

//     } catch (err: any) {
//       return res.status(400).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }
// }


// modules/college/college.controller.ts

import { Request, Response } from "express";
import { CollegeService } from "./college.service";

const collegeService = new CollegeService();

// export class CollegeController {

//   // 🔥 CREATE COLLEGE + ADMIN
//   async create(req: Request, res: Response) {
//     try {
//       const data = await collegeService.createCollegeWithAdmin(req.body);

//       return res.status(201).json({
//         success: true,
//         message: "College & Admin created successfully",
//         data,
//       });

//     } catch (err: any) {
//       return res.status(400).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Get All
//   async getAll(req: Request, res: Response) {
//     try {
//       // const colleges = await collegeService.getAllColleges();
//       const colleges = await collegeService.getAllColleges(req.user);

//       return res.json({
//         success: true,
//         data: colleges,
//       });

//     } catch (err: any) {
//       return res.status(500).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Get By ID
//   async getById(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       if (!id) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid ID",
//         });
//       }

//       const college = await collegeService.getCollegeById(id);

//       return res.json({
//         success: true,
//         data: college,
//       });

//     } catch (err: any) {
//       return res.status(404).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Update
//   async update(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       const updatedCollege = await collegeService.updateCollege(id, req.body);

//       return res.json({
//         success: true,
//         message: "College updated successfully",
//         data: updatedCollege,
//       });

//     } catch (err: any) {
//       return res.status(400).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Toggle Status
//   async toggleStatus(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       const college = await collegeService.toggleCollegeStatus(id);

//       return res.json({
//         success: true,
//         message: "Status updated",
//         data: college,
//       });

//     } catch (err: any) {
//       return res.status(400).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }

//   // ✅ Delete
//   async delete(req: Request, res: Response) {
//     try {
//       const id = Number(req.params.id);

//       await collegeService.deleteCollege(id);

//       return res.json({
//         success: true,
//         message: "College deleted successfully",
//       });

//     } catch (err: any) {
//       return res.status(400).json({
//         success: false,
//         message: err.message,
//       });
//     }
//   }
// }

// modules/college/college.controller.ts

export class CollegeController {

  async create(req: any, res: Response) {
    try {
      const data = await collegeService.createCollegeWithAdmin(req.body);

      res.status(201).json({
        success: true,
        message: "College created",
        data,
      });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  async getAll(req: any, res: Response) {
    try {
      const colleges = await collegeService.getAllColleges(req.user);

      res.json({ success: true, data: colleges });

    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  }

  async getById(req: any, res: Response) {
    try {
      const id = Number(req.params.id);

      const college = await collegeService.getCollegeById(id, req.user);

      res.json({ success: true, data: college });

    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }

  async update(req: any, res: Response) {
    try {
      const id = Number(req.params.id);

      const updated = await collegeService.updateCollege(
        id,
        req.body,
        req.user
      );

      res.json({ success: true, data: updated });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  async toggleStatus(req: any, res: Response) {
    try {
      const id = Number(req.params.id);

      const data = await collegeService.toggleCollegeStatus(
        id,
        req.user
      );

      res.json({ success: true, data });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  async delete(req: any, res: Response) {
    try {
      const id = Number(req.params.id);

      await collegeService.deleteCollege(id, req.user);

      res.json({ success: true, message: "Deleted" });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }
}