import { create } from 'zustand';
import { Match } from '@/types';
import { MatchService } from '../api/match.service';

interface MatchState {
  matches: Match[];
  loading: boolean;
  error: string | null;
  fetchMatches: () => Promise<void>;
  updateMatch: (matchId: string, updates: Partial<Match>) => void;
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
  },
  updateMatch: (matchId, updates) => {
    set((state) => ({
      matches: state.matches.map((m) => 
        m.id === matchId 
          ? { ...m, ...updates, teamA: { ...m.teamA, ...(updates.teamA || {}) }, teamB: { ...m.teamB, ...(updates.teamB || {}) } } 
          : m
      )
    }));
  }
}));
