import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();


const envSchema = z.object({
  PORT: z.coerce.number().default(5000),

  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  MONGO_URI: z.string().min(1, "MONGO_URI is required"),

  JWT_ACCESS_SECRET: z.string().min(1),
  JWT_REFRESH_SECRET: z.string().min(1),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

  UPLOAD_PATH: z.string().default("uploads/"),
  MAX_FILE_SIZE: z.coerce.number().default(5 * 1024 * 1024),


  CLIENT_URL: z.string().url(),
  BACKEND_URL: z.string().url(),

  REDIS_URL: z.string().url(),

  EMAIL_SERVICE: z.string().optional(),
  EMAIL_USER: z.string().email().optional(),
  EMAIL_PASS: z.string().optional(),

  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
});


const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:");
  console.error(parsedEnv.error.format());
  process.exit(1);
}


export const env = parsedEnv.data;


export const isDev = env.NODE_ENV === "development";
export const isProd = env.NODE_ENV === "production";