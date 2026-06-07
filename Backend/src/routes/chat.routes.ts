import express from "express";
import { createChat, getAllChats, deleteChat, getChatById } from "@/controllers/chat.controller";
import { AUthMiddleware } from "@/middlewares/auth.middleware";

const router = express.Router();

router.post("/", AUthMiddleware, createChat);
router.get("/", AUthMiddleware,getAllChats);
router.get("/:id", AUthMiddleware, getChatById);
router.delete("/:id", AUthMiddleware, deleteChat);

export default router;