import {
  Request,
  Response,
} from "express";
import { AuthRequest } from "../../types/authRequest";
import { FeeService } from "./fee.service";

export class FeeController {
  private service =
    new FeeService();

  createFeeStructure = async (
    req: Request,
    res: Response
  ) => {
    try {
      const data =
        await this.service.createFeeStructure(
          req.body
        );

      res.json({
        success: true,
        data,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };

  assignFees = async (
    req: AuthRequest,
    res: Response
  ) => {
    try {
      const data =
       await this.service.assignFees(req.body, req.user);
      res.json({
        success: true,
        data,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message:
          error.message ||
          "Failed to assign fees",
      });
    }
  };

payFee = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const data = await this.service.payFee(
      Number(req.params.id),
      req.body.paidAmount,
      req.user // ✅ now safe
    );

    res.json({
      success: true,
      data,
    });

  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// getStudentFeeById = async (req: AuthRequest, res: Response) => {
//     try {
//       const { id } = req.params;

//       if (!id) {
//         return res.status(400).json({
//           success: false,
//           message: "Fee ID is required",
//         });
//       }

//       const fee = await this.service.getStudentFeeById(
//   Number(id),
//   (req as any).user
// );

//       if (!fee) {
//         return res.status(404).json({
//           success: false,
//           message: "Fee not found",
//         });
//       }

//       return res.status(200).json({
//         success: true,
//         data: fee,
//       });
//     } catch (error) {
//       console.error("Error fetching fee by id:", error);

//       return res.status(500).json({
//         success: false,
//         message: "Internal Server Error",
//       });
//     }
//   };


getStudentFeeById = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const fee = await this.service.getStudentFeeById(
      Number(req.params.id),
      req.user // ✅ now works
    );

    res.json({
      success: true,
      data: fee,
    });

  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
  getStudentFees = async (
  req: AuthRequest,
  res: Response
) => {
 const data = await this.service.getStudentFees(
  req.query,
  (req as any).user
);


// ✅ SAFE LOG
    if (data.length > 0) {
      console.log("ACADEMICS:", data[0]?.student?.academics);
    }
  res.json({
    success: true,
    data,
  });
};

//   getStudentFees = async (


//     req: Request,
//     res: Response
//   ) => {
//     try {
//       const data =
//         await this.service.getStudentFees();

//       res.json({
//         success: true,
//         data,
//       });
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };

  // ✅ NEW
  getEligibleStudents = async (
    req: AuthRequest,
    res: Response
  ) => {
    try {
      const semester = Number(
        req.query.semester
      );

      const data =
        await this.service.getEligibleStudents(
          semester
        );

      res.json({
        success: true,
        data,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };

getMyFees = async (req: any, res: Response) => {
  try {

      const studentId = req.user.studentId; // 🔥
    console.log("LOGGED STUDENT ID:", studentId);

  const data = await this.service.getMyFees(studentId, req.user);

    // const data = await this.service.getMyFees(req.user);

    res.json({
      success: true,
      data,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

}