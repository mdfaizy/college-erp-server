// src/modules/permission/permission.routes.ts

import { Router } from "express";
import PermissionController from "./permission.controller";

const router = Router();

// ✅ Create Permission
router.post("/", (req, res) =>
  PermissionController.createPermission(req, res)
);

// ✅ Get All Permissions
router.get("/", (req, res) =>
  PermissionController.getAllPermissions(req, res)
);

// ✅ Get by ID
router.get("/:id", (req, res) =>
  PermissionController.getPermissionById(req, res)
);

// ✅ Update
router.put("/:id", (req, res) =>
  PermissionController.updatePermissionById(req, res)
);

// ✅ Delete
router.delete("/:id", (req, res) =>
  PermissionController.deletePermissionById(req, res)
);

export default router;