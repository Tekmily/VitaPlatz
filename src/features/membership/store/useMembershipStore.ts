import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MembershipTier } from '@/types';

interface MembershipState {
  currentTier: MembershipTier;
  subscriptionEnd?: string;
  isProcessing: boolean;
  
  // Actions
  upgrade: (tier: MembershipTier) => Promise<void>;
  downgrade: () => void;
}

export const useMembershipStore = create<MembershipState>()(
  persist(
    (set) => ({
      currentTier: 'Standart',
      isProcessing: false,
      
      upgrade: async (tier) => {
        set({ isProcessing: true });
        // Simüle ödeme süreci
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const nextMonth = new Date();
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        
        set({ 
          currentTier: tier, 
          subscriptionEnd: nextMonth.toISOString(),
          isProcessing: false 
        });
      },
      
      downgrade: () => set({ currentTier: 'Standart', subscriptionEnd: undefined }),
    }),
    {
      name: 'vita-membership-storage',
    }
  )
);
