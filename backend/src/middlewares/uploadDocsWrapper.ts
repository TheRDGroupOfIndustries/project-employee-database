import { NextFunction, Request, Response } from "express";
import { uploadDocs } from "./uploadDocs";

export const uploadDocsHandler = (req: Request, res: Response, next: NextFunction) => {
  uploadDocs(req, res, (err: any) => {
    if (err instanceof Error) {
      return res.status(400).json({ error: err.message });
    }
    next();
  });
};
