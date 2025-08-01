import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  role: 'Admin' | 'HR' | 'Employee';
  employeeRef?: mongoose.Types.ObjectId;
  isApproved?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['Admin', 'HR', 'Employee'],
    default: 'Employee'
  },
  employeeRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  isApproved: { type: Boolean, default: true }
}, { 
  timestamps: true
});

export default mongoose.model<IUser>('User', userSchema);
