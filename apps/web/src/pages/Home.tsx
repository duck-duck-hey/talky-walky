import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import Icon from '../components/Icon';

// Placeholder data for room list
const placeholderRooms = [
  { slug: 'general', mode: 'public', participants: 5 },
  { slug: 'team-a', mode: 'password', participants: 3 },
  { slug: 'random', mode: 'public', participants: 12 },
];

const Home: React.FC = () => {
  const [roomSlug, setRoomSlug] = useState('');
  const navigate = useNavigate();

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomSlug.trim()) {
      navigate(`/room/${roomSlug.trim()}`);
    }
  };

  return (
    <div className="home-container">
      <div className="create-room-section">
        <h2>Create a Room</h2>
        <form onSubmit={handleCreateRoom} className="create-room-form">
          <input
            type="text"
            value={roomSlug}
            onChange={(e) => setRoomSlug(e.target.value)}
            placeholder="Enter a room name"
            className="room-input"
            required
          />
          <button type="submit" className="create-button">
            Create or Join
          </button>
        </form>
      </div>

      <div className="room-list-section">
        <h2>Public Rooms</h2>
        {placeholderRooms.length > 0 ? (
          <div className="room-list">
            {placeholderRooms.map((room) => (
              <div key={room.slug} className="room-card" onClick={() => navigate(`/room/${room.slug}`)}>
                <div className="room-card-info">
                  <span className="room-card-slug">{room.slug}</span>
                  <span className="room-card-participants">
                    <Icon name="group" className="icon" /> {room.participants}
                  </span>
                </div>
                {room.mode === 'password' && <Icon name="lock" className="lock-icon" />}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No public rooms available. Create one to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;