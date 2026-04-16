// src/modules/permission/permission.controller.ts

import { Request, Response } from "express";
import { PermissionService } from "./permission.service";
import { HTTP_STATUS_CODE } from "../../comman/statusCode";

export class PermissionController {
  private service = new PermissionService();

  // ✅ FIX: number parsing
  private parseId(req: Request, res: Response): number | null {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
        message: "Invalid permission ID",
      });
      return null;
    }

    return id;
  }

  async createPermission(req: Request, res: Response) {
    try {
      const { key, description } = req.body;

      if (!key) {
        return res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
          message: "Key is required",
        });
      }

      const permission = await this.service.createPermission(key, description);

      return res.status(HTTP_STATUS_CODE.CREATED).json({
        message: "Permission created successfully",
        data: permission,
      });
    } catch (e: any) {
      return res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
        error: e.message,
      });
    }
  }

  async getAllPermissions(_req: Request, res: Response) {
    const permissions = await this.service.getAllPermissions();

    return res.status(HTTP_STATUS_CODE.OK).json({
      data: permissions,
    });
  }

  async getPermissionById(req: Request, res: Response) {
    const id = this.parseId(req, res);
    if (!id) return;

    const permission = await this.service.getPermissionById(id);

    return res.status(HTTP_STATUS_CODE.OK).json({
      data: permission,
    });
  }

  async updatePermissionById(req: Request, res: Response) {
    try {
      const id = this.parseId(req, res);
      if (!id) return;

      const { key, description } = req.body;

      const permission = await this.service.updatePermissionById(
        id,
        key,
        description
      );

      return res.status(HTTP_STATUS_CODE.OK).json({
        message: "Updated successfully",
        data: permission,
      });
    } catch (e: any) {
      return res.status(HTTP_STATUS_CODE.BAD_REQUEST).json({
        error: e.message,
      });
    }
  }

  async deletePermissionById(req: Request, res: Response) {
    const id = this.parseId(req, res);
    if (!id) return;

    await this.service.deletePermission(id);

    return res.status(HTTP_STATUS_CODE.OK).json({
      message: "Deleted successfully",
    });
  }
}

export default new PermissionController();