import { create } from 'zustand';
import { Club } from '@/types';
import { ClubService } from '../api/club.service';

interface ClubState {
  clubs: Club[];
  loading: boolean;
  error: string | null;
  fetchClubs: () => Promise<void>;
}

export const useClubStore = create<ClubState>((set) => ({
  clubs: [],
  loading: false,
  error: null,
  fetchClubs: async () => {
    set({ loading: true, error: null });
    try {
      const clubs = await ClubService.getClubs();
      set({ clubs, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  }
}));
