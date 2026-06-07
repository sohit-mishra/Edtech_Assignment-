import { Request, Response } from "express";
import Chat from "@/models/chatId.model";

export const createChat = async (req: Request, res: Response) => {
    try {
        const { content, question } = req.body;
        const userId = (req as any).user.id;

        const title = question.split(" ").slice(0, 4).join(" ");

        const chat = await Chat.create({
            title,
            content,
            question,
            userId,
        });

        res.status(201).json(chat);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllChats = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        const chats = await Chat.find({ userId })
            .populate("userId", "email")
            .sort({ createdAt: -1 });

        res.status(200).json(chats);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteChat = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const chat = await Chat.findOneAndDelete({
            _id: id,
            userId,
        });

        if (!chat) {
            return res.status(404).json({ message: "Not found" });
        }

        res.json({ message: "Deleted successfully" });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const getChatById = async(req:Request, res:Response)=>{

};