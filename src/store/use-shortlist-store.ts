import { create } from 'zustand';

interface ShortlistState {
  savedIds: string[];
  toggleItem: (id: string) => void;
  clearShortlist: () => void;
}

export const useShortlistStore = create<ShortlistState>((set) => ({
  savedIds: [],
  toggleItem: (id) =>
    set((state) => ({
      savedIds: state.savedIds.includes(id)
        ? state.savedIds.filter((item) => item !== id)
        : [...state.savedIds, id],
    })),
  clearShortlist: () => set({ savedIds: [] }),
}));
