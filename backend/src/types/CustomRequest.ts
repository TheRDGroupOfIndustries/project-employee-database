import { Request } from "express";
import { Multer } from "multer";

export interface CsvRequest extends Request {
  file: Express.Multer.File;
}
