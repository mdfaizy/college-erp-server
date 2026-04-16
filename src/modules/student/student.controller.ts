// import { Response } from "express";
// import { StudentService } from "./student.service";
// import { AuthRequest } from "../../types/authRequest";

// const service = new StudentService();

// export class StudentController {

//   async create(req: AuthRequest, res: Response) {
//     try {
//       const result = await service.createStudent(req.body, req.user);

//       res.status(201).json({
//         message: "Student Created Successfully",
//         data: result
//       });

//     } catch (error: any) {
//       res.status(500).json({
//         message: error.message
//       });
//     }
//   }

//   // ✅ GET ALL
// async getAll(req: AuthRequest, res: Response) {
//   try {
//     const data = await service.getAllStudents();

//     res.json({
//       message: "Students fetched successfully",
//       data
//     });

//   } catch (error: any) {
//     res.status(500).json({
//       message: error.message
//     });
//   }
// }

// // ✅ GET BY ID
// async getById(req: AuthRequest, res: Response) {
//   try {
//     const id = Number(req.params.id);

//     const data = await service.getStudentById(id);

//     res.json({
//       message: "Student fetched successfully",
//       data
//     });

//   } catch (error: any) {
//     res.status(404).json({
//       message: error.message
//     });
//   }
// }   

//   async promote(req: AuthRequest, res: Response) {
//     try {
//       const studentId = Number(req.params.id);

//       const data = await service.promoteStudent(studentId);

//       res.json({
//         message: "Student Promoted Successfully",
//         data
//       });

//     } catch (error: any) {
//       res.status(400).json({
//         message: error.message
//       });
//     }
//   }
// }


import { Response } from "express";
import { StudentService } from "./student.service";
import { AuthRequest } from "../../types/authRequest";

const service = new StudentService();

export class StudentController {
  async create(req: AuthRequest, res: Response) {
    try {
      const data =
        await service.createStudent(
          req.body,
          req.user
        );

      res.status(201).json(data);

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }


    // ✅ GET ALL
async getAll(req: AuthRequest, res: Response) {
  try {
    const data = await service.getAllStudents();

    res.json({
      message: "Students fetched successfully",
      data
    });

  } catch (error: any) {
    res.status(500).json({
      message: error.message
    });
  }
}
  async completeProfile(
    req: AuthRequest,
    res: Response
  ) {
    try {
      const data =
        await service.completeProfile(
          req.user.id,
          req.body
        );

      res.json({
        message:
          "Profile completed successfully",
        data,
      });

    } catch (error: any) {
      res.status(400).json({
        message: error.message,
      });
    }
  }

  async promote(req: AuthRequest, res: Response) {
  try {
    const studentId = Number(req.params.id);

    const data =
      await service.promoteStudent(studentId);

    res.json({
      message: "Student promoted successfully",
      data,
    });

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}

async getById(req: AuthRequest, res: Response) {
  try {
    const id = Number(req.params.id);

    const data = await service.getStudentById(id);

    res.json({
      message: "Student fetched successfully",
      data
    });

  } catch (error: any) {
    res.status(404).json({
      message: error.message
    });
  }
}   

async getMyProfile(req: AuthRequest, res: Response) {
  try {
    const data = await service.getMyProfile(req.user.id);

    res.json({
      message: "Profile fetched successfully",
      data,
    });

  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
}

async updateMyProfile(req: AuthRequest, res: Response) {
  try {
    const data = await service.updateMyProfile(
      req.user.id,
      req.body
    );

    res.json({
      message: "Profile updated successfully",
      data,
    });

  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}
}