import express from "express";
import { upload, uploader } from "@/controllers/upload.controller";
import { AUthMiddleware } from "@/middlewares/auth.middleware";

const router = express.Router();

router.post("/file", AUthMiddleware , uploader, upload);

export default router;