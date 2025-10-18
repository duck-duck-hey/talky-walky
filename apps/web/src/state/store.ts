import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { RoomDTO, ParticipantDTO } from '@talky-wolky/types';

interface RoomState {
  room: RoomDTO | null;
  participants: ParticipantDTO[];
  setRoom: (room: RoomDTO) => void;
  setParticipants: (participants: ParticipantDTO[]) => void;
  addParticipant: (participant: ParticipantDTO) => void;
  removeParticipant: (participantId: string) => void;
  updateParticipant: (participant: Partial<ParticipantDTO> & { id: string }) => void;
  clearRoom: () => void;
}

export const useRoomStore = create<RoomState>()(
  devtools(
    (set) => ({
      room: null,
      participants: [],
      setRoom: (room) => set({ room }),
      setParticipants: (participants) => set({ participants }),
      addParticipant: (participant) =>
        set((state) => ({
          participants: [...state.participants, participant],
        })),
      removeParticipant: (participantId) =>
        set((state) => ({
          participants: state.participants.filter((p) => p.id !== participantId),
        })),
      updateParticipant: (participantUpdate) =>
        set((state) => ({
          participants: state.participants.map((p) =>
            p.id === participantUpdate.id ? { ...p, ...participantUpdate } : p
          ),
        })),
      clearRoom: () => set({ room: null, participants: [] }),
    }),
    { name: 'RoomStore' }
  )
);

interface UserState {
  me: ParticipantDTO | null;
  setMe: (me: ParticipantDTO) => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    (set) => ({
      me: null,
      setMe: (me) => set({ me }),
    }),
    { name: 'UserStore' }
  )
);