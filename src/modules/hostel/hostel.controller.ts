// import { Request, Response } from "express";
// import { HostelService } from "./hostel.service";

// export class HostelController {
//   private service = new HostelService();

//   createHostel = async (req: Request, res: Response) => {
//     try {
//       const result = await this.service.createHostel(req.body);
//       res.status(201).json({ success: true, data: result });
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };

//   createFloor = async (req: Request, res: Response) => {
//     try {
//       const result = await this.service.createFloor(req.body);
//       res.status(201).json({ success: true, data: result });
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };

//   createRoom = async (req: Request, res: Response) => {
//     try {
//       const result = await this.service.createRoom(req.body);
//       res.status(201).json({ success: true, data: result });
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };

//   assignHostel = async (req: Request, res: Response) => {
//     try {
//       const result = await this.service.assignHostel(req.body);
//       res.status(201).json({ success: true, data: result });
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };

//   transferHostel = async (req: Request, res: Response) => {
//     try {
//       const result = await this.service.transferHostel(req.body);
//       res.status(200).json({ success: true, data: result });
//     } catch (error: any) {
//       res.status(400).json({
//         success: false,
//         message: error.message,
//       });
//     }
//   };


//   getAllocations = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.getAllocations();

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// getTransferHistory = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.getTransferHistory();

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// getHostels = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.getHostels();

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// getFloorsByHostel = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const hostelId = Number(
//       req.params.hostelId
//     );

//     const result =
//       await this.service.getFloorsByHostel(
//         hostelId
//       );

//     res.json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// getRooms = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.getRooms();

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// listHostels = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.listHostels();

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// updateHostel = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.updateHostel(
//         Number(req.params.id),
//         req.body
//       );

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// toggleHostel = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.toggleHostel(
//         Number(req.params.id)
//       );

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// deleteHostel = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     await this.service.deleteHostel(
//       Number(req.params.id)
//     );

//     res.status(200).json({
//       success: true,
//       message: "Hostel deleted successfully",
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// getRoomsByFloor = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const floorId = Number(
//       req.params.floorId
//     );

//     const result =
//       await this.service.getRoomsByFloor(
//         floorId
//       );

//     res.json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// listFloors = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.listFloors();

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// toggleFloor = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const result =
//       await this.service.toggleFloor(
//         Number(req.params.id)
//       );

//     res.status(200).json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// deleteFloor = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     await this.service.deleteFloor(
//       Number(req.params.id)
//     );

//     res.status(200).json({
//       success: true,
//       message: "Floor deleted",
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// getStudentAllocation = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const studentId = Number(
//       req.params.studentId
//     );

//     const result =
//       await this.service.getStudentAllocation(
//         studentId
//       );

//     res.status(200).json({
//       success: true,
//       data: result,
//       assigned: !!result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// getFilteredAllocations = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const hostelId = req.query
//       .hostelId
//       ? Number(req.query.hostelId)
//       : undefined;

//     const roomId = req.query.roomId
//       ? Number(req.query.roomId)
//       : undefined;

//     const result =
//       await this.service.getFilteredAllocations(
//         hostelId,
//         roomId
//       );

//     res.json({
//       success: true,
//       data: result,
//     });

//   } catch (error: any) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// }



import { Request, Response } from "express";
import { HostelService } from "./hostel.service";

export class HostelController {
  private service = new HostelService();

  createHostel = async (req: Request, res: Response) => {
    const data = await this.service.createHostel(req.body);
    res.json({ success: true, data });
  };

  assignHostel = async (req: Request, res: Response) => {
    const data = await this.service.assignHostel(req.body);
    res.json({ success: true, data });
  };

  transferHostel = async (req: Request, res: Response) => {
    const data = await this.service.transferHostel(req.body);
    res.json({ success: true, data });
  };

  getHostels = async (_req: Request, res: Response) => {
    const data = await this.service.getHostels();
    res.json({ success: true, data });
  };

  getAllocations = async (_req: Request, res: Response) => {
    const data = await this.service.getAllocations();
    res.json({ success: true, data });
  };
}