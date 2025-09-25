import express from "express";
import { connectDB, closeDB } from "./config/db";
import { configDotenv } from "dotenv";
configDotenv();

const app = express();
app.use(express.json());

const PORT = process.env["PORT"] || 3000;

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });

  const shutdown = async () => {
    console.log("\n🛑 Shutting down...");
    server.close(async () => {
      console.log("🧹 Express server closed");
      await closeDB();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown); // Ctrl+C
  process.on("SIGTERM", shutdown); // kill or container stop
};

startServer();
