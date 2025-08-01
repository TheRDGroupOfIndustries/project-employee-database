import express from "express";
import { getAuditLogs } from "../controllers/auditController";
import { authenticate, authorizeRoles } from "../middlewares/authenticate";

const router = express.Router();

router.get("/", authenticate, authorizeRoles("Admin", "HR"), getAuditLogs);

export default router;
