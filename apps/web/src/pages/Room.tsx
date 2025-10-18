import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';
import { useRoomStore } from '../state/store';
import PTTButton from '../components/PTTButton';
import ParticipantList from '../components/ParticipantList';
import './Room.css';

const Room: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const socket = useSocket(slug || '');
  const { room, participants } = useRoomStore();

  useEffect(() => {
    if (socket) {
      const handleAudioChunk = async (payload: any) => {
        const blob = new Blob([payload.data], { type: 'audio/webm;codecs=opus' });
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        audio.play().catch(e => console.error("Error playing audio:", e));
      };

      socket.on('audio_chunk', handleAudioChunk);

      return () => {
        socket.off('audio_chunk', handleAudioChunk);
      };
    }
  }, [socket]);

  if (!room) {
    return <div className="room-loading">Connecting to room...</div>;
  }

  return (
    <div className="room-container">
      <div className="room-header">
        <h2>{room.slug}</h2>
        <p>Hold to talk — release to stop.</p>
      </div>
      <div className="room-main">
        <PTTButton socket={socket} />
      </div>
      <div className="room-sidebar">
        <ParticipantList participants={participants} />
      </div>
    </div>
  );
};

export default Room;