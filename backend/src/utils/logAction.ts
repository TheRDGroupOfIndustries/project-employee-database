// utils/logAction.ts
import AuditLog from "../models/AuditLog";

export const logAction = async ({
  userId,
  action,
  targetId,
  targetModel,
  changes
}: {
  userId: string;
  action: string;
  targetId: string;
  targetModel: string;
  changes?: Record<string, any>;
}) => {
  try {
    await AuditLog.create({
      action,
      performedBy: userId,
      target: targetId,
      targetModel,
      changes
    });
  } catch (err) {
    console.error("❌ Failed to log audit action:", (err as any).message);
  }
};
