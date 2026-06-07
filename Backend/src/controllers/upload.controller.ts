import { Request, Response } from "express";
import multer from "multer";
import fs from "fs";
const pdfModule = require("pdf-parse");
const pdfParse = pdfModule.default || pdfModule; 
import { v2 as cloudinary } from "cloudinary";
import { env } from "@/config/env";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

const uploadLocal = multer({ dest: "uploads/" });
export const uploader = uploadLocal.single("file");

export const upload = async (req: Request, res: Response) => {
  try {
    const file = req.file as Express.Multer.File;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    let extractedText = "";

    if (file.mimetype === "application/pdf") {
      const buffer = fs.readFileSync(file.path);

      const data = await pdfParse(buffer);

      extractedText = data.text;
    }

    else if (file.mimetype.startsWith("image/")) {
      extractedText = "Image uploaded (add AI later)";
    }

    const result = await cloudinary.uploader.upload(file.path, {
      resource_type: "auto",
      folder: "uploads",
    });

    fs.unlinkSync(file.path);

    return res.json({
      success: true,
      fileUrl: result.secure_url,
      extractedText,
    });

  } catch (error: any) {
    console.error("ERROR", error);
    return res.status(500).json({
      message: "Upload failed",
      error: error.message,
    });
  }
};