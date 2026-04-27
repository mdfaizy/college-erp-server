// src/modules/role/role.controller.ts
import { Request, Response } from "express";
import { RoleService } from "./role.service";

export class RoleController {
  private service = new RoleService();

  async getAllRoles(req: Request, res: Response) {
    // const collegeId = (req as any).collegeId;
    const collegeId = (req as any).user.collegeId;

    const roles = await this.service.getAllRoles(collegeId);

    return res.json(roles);
  }
// ✅ GET ROLE BY ID
async getRoleById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const collegeId = (req as any).user.collegeId;

    const role = await this.service.getRoleById(id, collegeId);

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    return res.json(role);

  } catch (err: any) {
    return res.status(400).json({
      message: err.message,
    });
  }
}

// ✅ UPDATE ROLE
async updateRole(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;
    const collegeId = (req as any).user.collegeId;

    const role = await this.service.updateRole(
      id,
      name,
      collegeId
    );

    return res.json({
      message: "Role updated successfully",
      data: role,
    });

  } catch (err: any) {
    return res.status(400).json({
      message: err.message,
    });
  }
}
  async createRole(req: Request, res: Response) {
    const { name } = req.body;
    // const collegeId = (req as any).collegeId;

    const collegeId = (req as any).user.collegeId;

    const role = await this.service.createRole(name, collegeId);

    return res.json(role);
  }

  // async assignPermissions(req: Request, res: Response) {
  //   const { roleId, permissionIds } = req.body;
  //   // const collegeId = (req as any).collegeId;
  //   const collegeId = (req as any).user.collegeId;

  //   const role = await this.service.assignPermissions(
  //     roleId,
  //     permissionIds,
  //     collegeId
  //   );

  //   return res.json(role);
  // }

// async assignPermissions(req: Request, res: Response) {
//   const user = (req as any).user;

//   if (!user) {
//     return res.status(401).json({ message: "Unauthorized" });
//   }

//   const { roleId, permissionIds } = req.body;
//   const collegeId = user.collegeId;

//   const role = await this.service.assignPermissions(
//     roleId,
//     permissionIds,
//     collegeId
//   );

//   // ✅ FIX: return clean object
//   return res.json({
//     id: role.id,
//     name: role.name,
//     collegeId: role.collegeId,
//     permissions: role.privileges?.map((p: any) => p.permission.key) || [],
//   });
// }

async assignPermissions(req: Request, res: Response) {
  try {
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { roleId, permissionIds } = req.body;

    const role = await this.service.assignPermissions(
      roleId,
      permissionIds,
      user.collegeId
    );

    return res.json({
      id: role.id,
      name: role.name,
      collegeId: role.collegeId,
      permissions:
        role.privileges?.map((p: any) => p.permission.key) || [],
    });

  } catch (err: any) {
    return res.status(400).json({ message: err.message });
  }
}

  async deleteRole(req: Request, res: Response) {
    const id = Number(req.params.id); 
    // const collegeId = (req as any).collegeId;
    const collegeId = (req as any).user.collegeId;

    await this.service.deleteRole(id, collegeId);

    return res.json({ message: "Deleted" });
  }
}