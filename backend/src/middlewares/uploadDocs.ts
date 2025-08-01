// middlewares/uploadDocs.ts
import multer, { FileFilterCallback } from "multer";
import path from "path";

const storage = multer.memoryStorage();

const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  const fileExt = path.extname(file.originalname).toLowerCase();
  const isPdf = file.mimetype === "application/pdf" || fileExt === ".pdf";

  if (isPdf) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed."));
  }
};

export const uploadDocs = multer({
  storage,
  fileFilter,
}).fields([
  { name: "resume", maxCount: 1 },
  { name: "aadhar", maxCount: 1 }, 
]);