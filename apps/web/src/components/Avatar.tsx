import React from 'react';
import './Avatar.css';

interface AvatarProps {
  name: string;
  hue: number;
  isSpeaking?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({ name, hue, isSpeaking }) => {
  const initials = name.substring(0, 2).toUpperCase();
  const speakingClass = isSpeaking ? 'speaking' : '';

  return (
    <div
      className={`avatar ${speakingClass}`}
      style={{ '--avatar-hue': hue } as React.CSSProperties}
    >
      <span className="initials">{initials}</span>
      <div className="speaking-indicator"></div>
    </div>
  );
};

export default Avatar;