import express from "express";
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getAnEmployee,
  updateEmployee,
  updateOwnProfile,
  uploadEmployeeDocuments,
  uploadProfileImage,
} from "../controllers/employeeController";
import { authenticate, authorizeRoles } from "../middlewares/authenticate";
import { upload } from "../utils/multer";
import { uploadDocsHandler } from "../middlewares/uploadDocsWrapper";

const router = express.Router();
router.post(
  "/upload-docs",
  authenticate,
  authorizeRoles("Employee","HR","Admin"),
  uploadDocsHandler,
  uploadEmployeeDocuments
);

router.put(
  "/me",
  authenticate,
  authorizeRoles("Employee", "HR", "Admin"),
  updateOwnProfile
);
router.get(
  "/:id",
  authenticate,
  authorizeRoles("Employee", "HR", "Admin"),
  getAnEmployee
);

router.post(
  "/create",
  authenticate,
  authorizeRoles("Admin", "HR"),
  createEmployee
);
router.get("/", authenticate, authorizeRoles("Admin", "HR"), getAllEmployees);
router.put("/:id", authenticate, authorizeRoles("Admin", "HR"), updateEmployee);
router.delete(
  "/:id",
  authenticate,
  authorizeRoles("Admin"),
  deleteEmployee
);
router.post(
  "/upload-profile",
  authenticate,
  authorizeRoles("Employee", "Admin", "HR"),
  upload.single("profileImage"),
  uploadProfileImage
);

export default router;
