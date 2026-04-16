import { Request, Response } from "express";
import { CollegeService } from "./college.service";

const collegeService = new CollegeService();

export class CollegeController {

  // ✅ Get All Colleges
  async getAll(req: Request, res: Response) {
    try {
      const colleges = await collegeService.getAllColleges();

      return res.json({
        success: true,
        data: colleges,
      });

    } catch (err: any) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  // ✅ Get College By ID
  async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Invalid ID",
        });
      }

      const college = await collegeService.getCollegeById(id);

      return res.json({
        success: true,
        data: college,
      });

    } catch (err: any) {
      return res.status(404).json({
        success: false,
        message: err.message,
      });
    }
  }

  // ✅ Update College
  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const updatedCollege = await collegeService.updateCollege(id, req.body);

      return res.json({
        success: true,
        message: "College updated successfully ✏️",
        data: updatedCollege,
      });

    } catch (err: any) {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }
async toggleStatus(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const college =
      await collegeService.toggleCollegeStatus(id);

    res.json({
      success: true,
      message: "College status updated",
      data: college,
    });

  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
}
  // ✅ Delete College (Soft Delete)
  async delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      await collegeService.deleteCollege(id);

      return res.json({
        success: true,
        message: "College deleted successfully 🗑️",
      });

    } catch (err: any) {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }
}