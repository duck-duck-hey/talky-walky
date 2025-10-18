export type ID = string;

export interface RoomDTO {
  slug: string;
  mode: 'public' | 'password' | 'invite';
  createdAt: number;
  maxParticipants: number;
}

export interface ParticipantDTO {
  id: ID;
  name: string; // initials if none
  avatarHue: number; // 0..360 for simple color avatar
  joinedAt: number;
  speaking: boolean;
}

export interface AudioChunkDTO {
  room: string;
  from: ID;
  codec: 'opus/webm';
  ts: number;
  data: ArrayBuffer; // binary
}

// Socket.IO Event Payloads
export interface JoinRoomPayload {
  slug: string;
  password?: string;
}

export interface RoomJoinedPayload {
  room: RoomDTO;
  you: ParticipantDTO;
}

export interface JoinErrorPayload {
  reason: 'not_found' | 'bad_password' | 'full';
}

export interface ParticipantsPayload {
  participants: ParticipantDTO[];
}

export interface SpeakingPayload {
  id: string;
  active: boolean;
}

export interface ServerToClientEvents {
  room_joined: (payload: RoomJoinedPayload) => void;
  join_error: (payload: JoinErrorPayload) => void;
  participants: (payload: ParticipantsPayload) => void;
  speaking: (payload: SpeakingPayload) => void;
  audio_chunk: (payload: AudioChunkDTO) => void;
}

export interface ClientToServerEvents {
  join_room: (payload: JoinRoomPayload) => void;
  leave_room: () => void;
  audio_chunk: (payload: AudioChunkDTO) => void;
  speaking: (payload: { active: boolean }) => void;
}