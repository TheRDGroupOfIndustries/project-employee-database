import mongoose, { Document, Schema } from "mongoose";

export interface IEmployee extends Document {
  empCode: string;
  fullName: string;
  email: string;
  passwordHash?: string;
  role: mongoose.Types.ObjectId;
  department: mongoose.Types.ObjectId;
  joiningDate: Date;
  employmentType: "Intern" | "Full-time" | "Freelancer" | "Contract";
  status?: "Active" | "Inactive";
  isManagement?: boolean;
  profileImage?: string;
  resumePdf?: string;
  aadhaarPdf?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const employeeSchema = new Schema<IEmployee>(
  {
    empCode: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String },
 
    role: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },
    department: {
      type: Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    joiningDate: { type: Date, required: true },
    employmentType: {
      type: String,
      enum: ["Intern", "Full-time", "Freelancer", "Contract"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    isManagement: { type: Boolean, default: false },
    profileImage: { type: String },
    resumePdf: { type: String },
    aadhaarPdf: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IEmployee>("Employee", employeeSchema);
