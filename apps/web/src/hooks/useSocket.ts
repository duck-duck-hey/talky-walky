import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useRoomStore, useUserStore } from '../state/store';
import {
  ServerToClientEvents,
  ClientToServerEvents,
} from '@talky-wolky/types';
import { createLogger } from '../lib/logger';

const logger = createLogger('useSocket');
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

export const useSocket = (roomSlug: string, password?: string) => {
  const socketRef = useRef<Socket<ServerToClientEvents, ClientToServerEvents> | null>(null);
  const { setRoom, setParticipants, updateParticipant, clearRoom } = useRoomStore();
  const { setMe } = useUserStore();

  useEffect(() => {
    if (!roomSlug) return;

    const socket = io(SOCKET_URL, {
      path: '/ws',
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    const onConnect = () => {
      logger.info('Connected to server.');
      socket.emit('join_room', { slug: roomSlug, password });
    };

    const onDisconnect = (reason: Socket.DisconnectReason) => {
      logger.warn(`Disconnected from server: ${reason}`);
      clearRoom();
    };

    const onRoomJoined = (payload: any) => {
      logger.info('Joined room:', payload.room.slug);
      setRoom(payload.room);
      setMe(payload.you);
    };

    const onJoinError = (payload: any) => {
      logger.error(`Failed to join room: ${payload.reason}`);
      // Handle error display in the UI
    };

    const onParticipants = (payload: any) => {
      logger.info('Participants update:', payload.participants);
      setParticipants(payload.participants);
    };

    const onSpeaking = (payload: any) => {
      updateParticipant({ id: payload.id, speaking: payload.active });
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('room_joined', onRoomJoined);
    socket.on('join_error', onJoinError);
    socket.on('participants', onParticipants);
    socket.on('speaking', onSpeaking);

    return () => {
      logger.info('Cleaning up socket connection.');
      socket.emit('leave_room');
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('room_joined', onRoomJoined);
      socket.off('join_error', onJoinError);
      socket.off('participants', onParticipants);
      socket.off('speaking', onSpeaking);
      socket.disconnect();
      clearRoom();
    };
  }, [roomSlug, password, setRoom, setParticipants, setMe, updateParticipant, clearRoom]);

  return socketRef.current;
};