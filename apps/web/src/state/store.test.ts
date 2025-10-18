import { useRoomStore } from './store';
import { RoomDTO, ParticipantDTO } from '@talky-wolky/types';
import { act } from 'react-dom/test-utils';

describe('useRoomStore', () => {
  const initialRoom: RoomDTO = {
    slug: 'test-room',
    mode: 'public',
    createdAt: Date.now(),
    maxParticipants: 10,
  };

  const participant1: ParticipantDTO = {
    id: '1',
    name: 'Alice',
    avatarHue: 120,
    joinedAt: Date.now(),
    speaking: false,
  };

  const participant2: ParticipantDTO = {
    id: '2',
    name: 'Bob',
    avatarHue: 240,
    joinedAt: Date.now(),
    speaking: false,
  };

  beforeEach(() => {
    // Reset the store before each test
    act(() => {
      useRoomStore.setState({ room: null, participants: [] });
    });
  });

  it('should set the room', () => {
    act(() => {
      useRoomStore.getState().setRoom(initialRoom);
    });
    expect(useRoomStore.getState().room).toEqual(initialRoom);
  });

  it('should set participants', () => {
    act(() => {
      useRoomStore.getState().setParticipants([participant1, participant2]);
    });
    expect(useRoomStore.getState().participants).toHaveLength(2);
  });

  it('should add a participant', () => {
    act(() => {
      useRoomStore.getState().addParticipant(participant1);
    });
    expect(useRoomStore.getState().participants).toContainEqual(participant1);
  });

  it('should remove a participant', () => {
    act(() => {
      useRoomStore.getState().setParticipants([participant1, participant2]);
      useRoomStore.getState().removeParticipant('1');
    });
    expect(useRoomStore.getState().participants).not.toContainEqual(participant1);
    expect(useRoomStore.getState().participants).toContainEqual(participant2);
  });

  it('should update a participant', () => {
    act(() => {
      useRoomStore.getState().setParticipants([participant1]);
      useRoomStore.getState().updateParticipant({ id: '1', speaking: true });
    });
    expect(useRoomStore.getState().participants[0].speaking).toBe(true);
  });

  it('should clear the room', () => {
    act(() => {
      useRoomStore.getState().setRoom(initialRoom);
      useRoomStore.getState().setParticipants([participant1]);
      useRoomStore.getState().clearRoom();
    });
    expect(useRoomStore.getState().room).toBeNull();
    expect(useRoomStore.getState().participants).toHaveLength(0);
  });
});