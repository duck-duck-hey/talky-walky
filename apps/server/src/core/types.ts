import { ParticipantDTO, RoomDTO, ID } from "@talky-wolky/types";
import { Socket } from "socket.io";
import { ClientToServerEvents, ServerToClientEvents } from "@talky-wolky/types";

export type AppSocket = Socket<ClientToServerEvents, ServerToClientEvents>;

export interface Participant extends ParticipantDTO {
  socket: AppSocket;
}

export interface Room extends RoomDTO {
  participants: Map<ID, Participant>;
  passwordHash?: string;
}