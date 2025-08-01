import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DB_URL!);
    console.log("Connected to the db");
    return true;
  } catch (err) {
    console.log((err as Error).message);
    return false;
  }
};
export default connectDb;
