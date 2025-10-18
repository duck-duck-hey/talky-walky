import { Server, Socket } from "socket.io";
import {
  ClientToServerEvents,
  ServerToClientEvents,
} from "@talky-wolky/types";
import { createLogger } from "../utils/logger";
import { handleRoomEvents } from "./rooms";

const logger = createLogger("socket");

export function setupSocketServer(
  io: Server<ClientToServerEvents, ServerToClientEvents>
) {
  const talkyWolkyNamespace = io.of("/ws");

  talkyWolkyNamespace.on("connection", (socket) => {
    logger.info(`New client connected: ${socket.id}`);

    handleRoomEvents(talkyWolkyNamespace, socket);

    socket.on("disconnect", (reason) => {
      logger.info(`Client disconnected: ${socket.id}. Reason: ${reason}`);
      // The `handleRoomEvents` should handle cleanup when a user disconnects.
    });
  });

  logger.info("Socket.IO server setup complete.");
}