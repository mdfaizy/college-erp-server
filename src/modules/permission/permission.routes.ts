// src/modules/permission/permission.routes.ts

import { Router } from "express";
import PermissionController from "./permission.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

// ✅ Create Permission
router.post("/",   authMiddleware,(req, res) =>
  PermissionController.createPermission(req, res)
);

// ✅ Get All Permissions
router.get("/", authMiddleware,(req, res) =>

  PermissionController.getAllPermissions(req, res)
);

// ✅ Get by ID
router.get("/:id",  authMiddleware, (req, res) =>
  PermissionController.getPermissionById(req, res)
);

// ✅ Update
router.put("/:id",  authMiddleware, (req, res) =>
  PermissionController.updatePermissionById(req, res)
);

// ✅ Delete
router.delete("/:id",   authMiddleware, (req, res) =>
  PermissionController.deletePermissionById(req, res)
);

export default router;