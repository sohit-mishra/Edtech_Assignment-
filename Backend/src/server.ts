import app from "@/app";
import connectDB from "@/config/db";
import { env, isDev, isProd } from "@/config/env";
import redisConnect from "@/config/redis";

const startServer = async () => {
  try {
    await connectDB();
    await redisConnect();
    if (isDev) {
      console.log("Running in DEVELOPMENT mode");
    }

    if (isProd) {
      console.log("Running in PRODUCTION mode");
    }

    app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
    });

  } catch (error) {
    console.error("Server failed to start:", error);
    process.exit(1);
  }
};

startServer();