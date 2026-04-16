import { Request, Response } from "express";
import { RoleFormConfigService } from "./role-form-config.service";

const service =
  new RoleFormConfigService();

export class RoleFormConfigController {
  async create(
    req: Request,
    res: Response
  ) {
    const data =
      await service.createField(
        req.body
      );

    res.json(data);
  }

  async getByRole(
    req: Request,
    res: Response
  ) {
    const roleId = Number(
      req.params.roleId
    );

    const data =
      await service.getRoleFields(
        roleId
      );

    res.json(data);
  }
}