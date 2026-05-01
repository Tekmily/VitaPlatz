
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ModerationState {
  blockedWords: string[];
  isFilteringEnabled: boolean;
  
  // Actions
  addBlockedWord: (word: string) => void;
  removeBlockedWord: (word: string) => void;
  toggleFiltering: (enabled: boolean) => void;
}

export const useModerationStore = create<ModerationState>()(
  persist(
    (set) => ({
      blockedWords: [],
      isFilteringEnabled: true,
      
      addBlockedWord: (word) => set((state) => ({
        blockedWords: [...state.blockedWords, word.toLowerCase()].filter((v, i, a) => a.indexOf(v) === i)
      })),
      
      removeBlockedWord: (word) => set((state) => ({
        blockedWords: state.blockedWords.filter(w => w !== word.toLowerCase())
      })),
      
      toggleFiltering: (enabled) => set({ isFilteringEnabled: enabled }),
    }),
    {
      name: 'vita-moderation-storage',
    }
  )
);
