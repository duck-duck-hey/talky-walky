import http from "http";
import express from "express";
import { Server } from "socket.io";
import { config } from "dotenv";
import { setupSocketServer } from "./sockets";
import { createLogger } from "./utils/logger";
import cors from "cors";

config();

const logger = createLogger("server");
const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "*", // In production, restrict this to your frontend's domain
  methods: ["GET", "POST"]
}));

app.get("/", (req, res) => {
  res.send("Talky-Wolky Server is running!");
});

const io = new Server(server, {
  cors: {
    origin: "*", // Restrict in production
    methods: ["GET", "POST"]
  },
  path: "/ws"
});

setupSocketServer(io);

server.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});

process.on("unhandledRejection", (reason, promise) => {
  logger.error("Unhandled Rejection at:", promise, "reason:", reason);
});

process.on("uncaughtException", (error) => {
  logger.error("Uncaught Exception thrown:", error);
  process.exit(1);
});