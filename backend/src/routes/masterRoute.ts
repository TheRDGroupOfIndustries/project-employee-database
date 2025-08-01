import express from "express";
import { authenticate, authorizeRoles } from "../middlewares/authenticate";
import {
  createDepartment,
  getDepartments,
  updateDepartment,
  deleteDepartment,
  createRole,
  getRoles,
  updateRole,
  deleteRole,
} from "../controllers/masterController";

const router = express.Router();

// ------------------- Department -------------------
router.post(
  "/department",
  authenticate,
  authorizeRoles("Admin"),
  createDepartment
);

router.get(
  "/department",
  authenticate,
  authorizeRoles("Admin", "HR"),
  getDepartments
);

router.put(
  "/department/:id",
  authenticate,
  authorizeRoles("Admin"),
  updateDepartment
);

router.delete(
  "/department/:id",
  authenticate,
  authorizeRoles("Admin"),
  deleteDepartment
);

// ------------------- Role -------------------
router.post("/role", authenticate, authorizeRoles("Admin"), createRole);

router.get("/role", authenticate, authorizeRoles("Admin", "HR"), getRoles);

router.put("/role/:id", authenticate, authorizeRoles("Admin"), updateRole);

router.delete("/role/:id", authenticate, authorizeRoles("Admin"), deleteRole);

export default router;
