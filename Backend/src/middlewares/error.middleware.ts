import { Request, Response, NextFunction } from "express";
import { error } from "node:console";

export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("🔥 ERROR:", err);

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
}