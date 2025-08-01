import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dekw5zn1s",
  api_key: process.env.CLOUDINARY_API_KEY || "233526358191312",
  api_secret: process.env.CLOUDINARY_API_SECRET || "0WUo47XblVz66WVAMU1Pgu6Bopk",
});

export default cloudinary;
