import { create } from 'zustand';
import type { Planet } from '../types/models';

interface GameState {
  selectedHexId: string | null;
  planets: Planet[];
  resources: { energy: number; minerals_tonnes: number; dark_matter: number };
  setSelectedHexId: (id: string | null) => void;
  setPlanets: (planets: Planet[]) => void;
  fetchPlanets: () => Promise<void>;
}

export const useGameStore = create<GameState>((set) => ({
  selectedHexId: null,
  planets: [],
  resources: { energy: 0, minerals_tonnes: 0, dark_matter: 0 },
  setSelectedHexId: (id) => set({ selectedHexId: id }),
  setPlanets: (planets) => set({ planets }),
  fetchPlanets: async () => {
    try {
      const res = await fetch('/api/planets');
      const data = await res.json();
      set({ planets: data });
    } catch (e) {
      console.error('Failed to fetch planets', e);
    }
  },
}));
