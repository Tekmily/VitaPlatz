import { create } from 'zustand';
import { Match } from '@/types';
import { MatchService } from '../api/match.service';

interface MatchState {
  matches: Match[];
  loading: boolean;
  error: string | null;
  fetchMatches: () => Promise<void>;
}

export const useMatchStore = create<MatchState>((set) => ({
  matches: [],
  loading: false,
  error: null,
  fetchMatches: async () => {
    set({ loading: true, error: null });
    try {
      const matches = await MatchService.getMatches();
      set({ matches, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  }
}));
