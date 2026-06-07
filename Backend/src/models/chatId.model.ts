import mongoose, { Schema, Document } from "mongoose";

export interface IChat extends Document {
    title: string;
    content?: string;
    fileName?: string;
    userId: string;
    question: string;
    createdAt: Date;
    updatedAt: Date;
}

const ChatSchema: Schema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        content: {
            type: String,
            lowercase: true,
            trim: true,
        },
        fileName: {
            type: String,
            select: false,
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        question: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Chat = mongoose.models.Chat || mongoose.model<IChat>("Chat", ChatSchema);

export default Chat;