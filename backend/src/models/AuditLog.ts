import mongoose, { Document, Schema } from 'mongoose';

export interface IAuditLog extends Document {
  action: string;
  performedBy: mongoose.Types.ObjectId;
  target: mongoose.Types.ObjectId;
  targetModel: string;
  timestamp?: Date;
  changes?: Record<string, any>;
}
 
const auditLogSchema = new Schema<IAuditLog>({
  action: { type: String },
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  target: { type: mongoose.Schema.Types.ObjectId },
  targetModel: { type: String },
  timestamp: { type: Date, default: Date.now },
  changes: { type: Schema.Types.Mixed }
});

export default mongoose.model<IAuditLog>('AuditLog', auditLogSchema);
