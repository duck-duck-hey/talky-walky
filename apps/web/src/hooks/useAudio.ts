import { useState, useEffect, useRef } from 'react';
import { createLogger } from '../lib/logger';

const logger = createLogger('useAudio');

export const useAudio = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const getMicPermission = async () => {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      setStream(audioStream);
      setError(null);
      logger.info('Microphone permission granted.');
    } catch (err) {
      logger.error('Failed to get microphone permission:', err);
      setError('Microphone permission denied. Please enable it in your browser settings.');
    }
  };

  const startRecording = (onChunk: (chunk: Blob) => void) => {
    if (!stream) {
      logger.warn('No audio stream available to start recording.');
      return;
    }

    const recorder = new MediaRecorder(stream, {
      mimeType: 'audio/webm;codecs=opus',
      audioBitsPerSecond: 128000,
    });

    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        onChunk(event.data);
      }
    };

    recorder.start(150); // Slice into chunks every 150ms
    logger.info('Recording started.');
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      logger.info('Recording stopped.');
    }
  };

  const toggleMute = () => {
    if (stream) {
      stream.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    // Clean up the stream when the component unmounts
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    stream,
    isMuted,
    error,
    getMicPermission,
    startRecording,
    stopRecording,
    toggleMute,
  };
};