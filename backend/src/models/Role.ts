import mongoose, { Schema, Document } from "mongoose";

export interface IRole extends Document {
  title: string;
}

const roleSchema = new Schema<IRole>({
  title: { type: String, required: true, unique: true },
});

export default mongoose.model<IRole>("Role", roleSchema);
 