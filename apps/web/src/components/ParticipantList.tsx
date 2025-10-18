import React from 'react';
import { ParticipantDTO } from '@talky-wolky/types';
import Avatar from './Avatar';
import './ParticipantList.css';

interface ParticipantListProps {
  participants: ParticipantDTO[];
}

const ParticipantList: React.FC<ParticipantListProps> = ({ participants }) => {
  return (
    <div className="participant-list">
      <h3>Participants ({participants.length})</h3>
      {participants.length > 0 ? (
        <ul>
          {participants.map((p) => (
            <li key={p.id} className="participant-item">
              <Avatar name={p.name} hue={p.avatarHue} isSpeaking={p.speaking} />
              <span className="participant-name">{p.name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-participants">No one else is here.</p>
      )}
    </div>
  );
};

export default ParticipantList;