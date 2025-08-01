import { Request, Response } from "express";
import AuditLog from "../models/AuditLog";

export const getAuditLogs = async (req: Request, res: Response) => {
  try {
    const logs = await AuditLog.find()
      .populate("performedBy", "fullName role email") // Show actor details
      .sort({ timestamp: -1 });

    res.status(200).json({ count: logs.length, data: logs });
  } catch (err: any) {
    res.status(500).json({ message: "Failed to fetch audit logs", error: err.message });
  }
};
