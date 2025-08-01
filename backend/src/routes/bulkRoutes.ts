import express from "express";
import {
  exportEmployees,
  importEmployees,
} from "../controllers/bulkController";
import { uploadCsv } from "../utils/multerCsv"; 
import { authenticate, authorizeRoles } from "../middlewares/authenticate";

const router = express.Router();

router.post(
  "/import",
  authenticate,
  authorizeRoles("Admin", "HR"),
  uploadCsv.single("file"), 
  importEmployees
);

router.get( 
  "/export",
  authenticate,
  authorizeRoles("Admin", "HR"),
  exportEmployees
);

export default router;
