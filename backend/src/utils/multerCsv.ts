// import multer from "multer";

// const storage = multer.diskStorage({
//   destination: (_req, _file, cb) => cb(null, "uploads/"),
//   filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
// });

// const fileFilter = (_req: any, file: Express.Multer.File, cb: any) => {
//   if (
//     file.mimetype === "text/csv" ||
//     file.originalname.endsWith(".csv")
//   ) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only CSV files are allowed"), false);
//   }
// };

// export const uploadCsv = multer({ storage, fileFilter });
// File: utils/multerCsv.ts
import multer from "multer";
import path from "path";
import fs from "fs";

const csvUploadPath = path.join(__dirname, "../../uploads/csv");
if (!fs.existsSync(csvUploadPath)) {
  fs.mkdirSync(csvUploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, csvUploadPath),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const fileFilter = (_req: any, file: Express.Multer.File, cb: any) => {
  if (file.mimetype === "text/csv" || file.originalname.endsWith(".csv")) {
    cb(null, true);
  } else {
    cb(new Error("Only CSV files are allowed"), false);
  }
};

export const uploadCsv = multer({ storage, fileFilter });
