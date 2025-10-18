import { roomStore } from './store';
import { Room } from './types';

describe('roomStore', () => {
  afterEach(() => {
    roomStore.clear();
  });

  it('should save and get a room', () => {
    const room: Room = {
      slug: 'test-room',
      mode: 'public',
      createdAt: Date.now(),
      maxParticipants: 10,
      participants: new Map(),
    };
    roomStore.save(room);
    const retrievedRoom = roomStore.get('test-room');
    expect(retrievedRoom).toEqual(room);
  });

  it('should return undefined for a non-existent room', () => {
    const retrievedRoom = roomStore.get('non-existent-room');
    expect(retrievedRoom).toBeUndefined();
  });

  it('should delete a room', () => {
    const room: Room = {
      slug: 'test-room',
      mode: 'public',
      createdAt: Date.now(),
      maxParticipants: 10,
      participants: new Map(),
    };
    roomStore.save(room);
    roomStore.delete('test-room');
    const retrievedRoom = roomStore.get('test-room');
    expect(retrievedRoom).toBeUndefined();
  });

  it('should check if a room exists', () => {
    const room: Room = {
      slug: 'test-room',
      mode: 'public',
      createdAt: Date.now(),
      maxParticipants: 10,
      participants: new Map(),
    };
    roomStore.save(room);
    expect(roomStore.has('test-room')).toBe(true);
    expect(roomStore.has('non-existent-room')).toBe(false);
  });

  it('should get all rooms', () => {
    const room1: Room = {
      slug: 'room1',
      mode: 'public',
      createdAt: Date.now(),
      maxParticipants: 10,
      participants: new Map(),
    };
    const room2: Room = {
      slug: 'room2',
      mode: 'public',
      createdAt: Date.now(),
      maxParticipants: 10,
      participants: new Map(),
    };
    roomStore.save(room1);
    roomStore.save(room2);
    const allRooms = roomStore.getAll();
    expect(allRooms).toHaveLength(2);
    expect(allRooms).toContain(room1);
    expect(allRooms).toContain(room2);
  });
});