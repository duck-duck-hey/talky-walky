import { Server as SocketIOServer } from "socket.io";
import {
  ClientToServerEvents,
  ServerToClientEvents,
  JoinRoomPayload,
  ParticipantDTO,
  ID,
} from "@talky-wolky/types";
import { AppSocket, Participant } from "../core/types";
import { roomStore } from "../core/store";
import { createLogger } from "../utils/logger";
import { Room } from "../core/types";

const logger = createLogger("rooms");
const MAX_PARTICIPANTS = process.env.ROOM_MAX ? parseInt(process.env.ROOM_MAX, 10) : 24;

export function handleRoomEvents(
  io: SocketIOServer<ClientToServerEvents, ServerToClientEvents>,
  socket: AppSocket
) {
  const joinRoom = (payload: JoinRoomPayload) => {
    const { slug, password } = payload;
    let room = roomStore.get(slug);

    if (!room) {
      // Create a new room if it doesn't exist
      room = {
        slug,
        mode: password ? 'password' : 'public',
        createdAt: Date.now(),
        maxParticipants: MAX_PARTICIPANTS,
        participants: new Map(),
        // In a real app, hash the password with something like argon2
        passwordHash: password,
      };
      roomStore.save(room);
      logger.info(`Room created: ${slug}`);
    }

    if (room.participants.size >= room.maxParticipants) {
      socket.emit("join_error", { reason: "full" });
      return;
    }

    if (room.mode === 'password' && room.passwordHash !== password) {
      socket.emit("join_error", { reason: "bad_password" });
      return;
    }

    const newParticipant: Participant = {
      id: socket.id,
      name: `User ${Math.floor(Math.random() * 1000)}`, // Temporary name
      avatarHue: Math.floor(Math.random() * 360),
      joinedAt: Date.now(),
      speaking: false,
      socket,
    };

    room.participants.set(socket.id, newParticipant);
    socket.join(slug);

    // Store participant and room info on the socket for easy access
    socket.data.participantId = newParticipant.id;
    socket.data.roomSlug = slug;

    const participantDTO = toParticipantDTO(newParticipant);
    const roomDTO = { ...room, participants: undefined };

    socket.emit("room_joined", { room: roomDTO, you: participantDTO });
    broadcastParticipants(room);

    logger.info(`Client ${socket.id} joined room: ${slug}`);
  };

  const leaveRoom = () => {
    const { roomSlug, participantId } = socket.data;
    if (!roomSlug || !participantId) return;

    const room = roomStore.get(roomSlug);
    if (!room) return;

    room.participants.delete(participantId);
    socket.leave(roomSlug);
    logger.info(`Client ${participantId} left room: ${roomSlug}`);

    if (room.participants.size === 0) {
      roomStore.delete(roomSlug);
      logger.info(`Room destroyed: ${roomSlug}`);
    } else {
      broadcastParticipants(room);
    }
  };

  const handleAudioChunk = (payload: any) => {
    const { roomSlug } = socket.data;
    if (!roomSlug) return;

    // Broadcast to everyone in the room except the sender
    socket.to(roomSlug).emit("audio_chunk", { ...payload, from: socket.id });
  };

  const handleSpeaking = (payload: { active: boolean }) => {
    const { roomSlug, participantId } = socket.data;
    if (!roomSlug || !participantId) return;

    const room = roomStore.get(roomSlug);
    if (!room) return;

    const participant = room.participants.get(participantId);
    if (participant) {
      participant.speaking = payload.active;
      io.of("/ws").to(roomSlug).emit("speaking", { id: participantId, active: payload.active });
    }
  };

  const broadcastParticipants = (room: Room) => {
    const participants = Array.from(room.participants.values()).map(toParticipantDTO);
    io.of("/ws").to(room.slug).emit("participants", { participants });
  };

  socket.on("join_room", joinRoom);
  socket.on("leave_room", leaveRoom);
  socket.on("audio_chunk", handleAudioChunk);
  socket.on("speaking", handleSpeaking);
  socket.on("disconnect", leaveRoom);
}

function toParticipantDTO(participant: Participant): ParticipantDTO {
  const { id, name, avatarHue, joinedAt, speaking } = participant;
  return { id, name, avatarHue, joinedAt, speaking };
}