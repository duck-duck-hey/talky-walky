import { Room } from "./types";

const rooms = new Map<string, Room>();

export const roomStore = {
  get(slug: string): Room | undefined {
    return rooms.get(slug);
  },

  getAll(): Room[] {
    return Array.from(rooms.values());
  },

  save(room: Room): void {
    rooms.set(room.slug, room);
  },

  delete(slug: string): void {
    rooms.delete(slug);
  },

  has(slug: string): boolean {
    return rooms.has(slug);
  },

  // For testing purposes
  clear(): void {
    rooms.clear();
  }
};