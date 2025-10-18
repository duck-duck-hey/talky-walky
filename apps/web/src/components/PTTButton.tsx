import React from 'react';
import Icon from './Icon';
import Ripple from './Ripple';
import './PTTButton.css';
import { usePTT } from '../hooks/usePTT';
import { Socket } from 'socket.io-client';
import { ClientToServerEvents, ServerToClientEvents } from '@talky-wolky/types';

interface PTTButtonProps {
  socket: Socket<ServerToClientEvents, ClientToServerEvents> | null;
}

const PTTButton: React.FC<PTTButtonProps> = ({ socket }) => {
  const { isTalking, startTalking, stopTalking } = usePTT(socket);

  return (
    <button
      className={`twk-ptt ${isTalking ? 'talking' : ''}`}
      onMouseDown={startTalking}
      onMouseUp={stopTalking}
      onTouchStart={startTalking}
      onTouchEnd={stopTalking}
      aria-pressed={isTalking}
    >
      <Icon name="mic" className="icon" />
      {isTalking && <Ripple />}
    </button>
  );
};

export default PTTButton;