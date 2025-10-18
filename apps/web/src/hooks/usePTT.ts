import { useState, useCallback, useEffect } from 'react';
import { useAudio } from './useAudio';
import { Socket } from 'socket.io-client';
import { ClientToServerEvents, ServerToClientEvents } from '@talky-wolky/types';

export const usePTT = (
  socket: Socket<ServerToClientEvents, ClientToServerEvents> | null
) => {
  const { startRecording, stopRecording, getMicPermission, stream } = useAudio();
  const [isTalking, setIsTalking] = useState(false);

  const handleAudioChunk = useCallback(async (chunk: Blob) => {
    if (socket) {
      const arrayBuffer = await chunk.arrayBuffer();
      socket.emit('audio_chunk', {
        // These are placeholder values that should be filled with actual data
        room: 'placeholder',
        from: 'placeholder',
        codec: 'opus/webm',
        ts: Date.now(),
        data: arrayBuffer,
      });
    }
  }, [socket]);

  const startTalking = useCallback(() => {
    if (!isTalking) {
      setIsTalking(true);
      startRecording(handleAudioChunk);
      socket?.emit('speaking', { active: true });
    }
  }, [isTalking, startRecording, handleAudioChunk, socket]);

  const stopTalking = useCallback(() => {
    if (isTalking) {
      setIsTalking(false);
      stopRecording();
      socket?.emit('speaking', { active: false });
    }
  }, [isTalking, stopRecording, socket]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space' && !event.repeat) {
        startTalking();
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        stopTalking();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [startTalking, stopTalking]);

  // Request mic permission on hook initialization
  useEffect(() => {
    if(!stream) {
      getMicPermission();
    }
  }, [getMicPermission, stream])

  return { isTalking, startTalking, stopTalking };
};