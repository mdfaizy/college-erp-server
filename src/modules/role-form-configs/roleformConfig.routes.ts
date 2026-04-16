import { Router } from "express";
import { RoleFormConfigController } from "./role-form-config.controller";

const router = Router();
const controller =
  new RoleFormConfigController();

router.post(
  "/",
  controller.create.bind(
    controller
  )
);

router.get(
  "/:roleId",
  controller.getByRole.bind(
    controller
  )
);

export default router;