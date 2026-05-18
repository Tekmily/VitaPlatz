import { create } from 'zustand';
import { OverlayType } from '@/types';

type TabType = 'feed' | 'explore' | 'reels' | 'live' | 'sports-center' | 'ai-coach' | 'matches' | 'courts' | 'clubs' | 'fan-hubs' | 'leaderboard' | 'payment' | 'tournaments' | 'pro-hub' | 'teammates' | 'refunds' | 'transfer' | 'expenses' | 'ads' | 'reviews';

interface UIState {
  // Navigation & Layout
  activeTab: TabType;
  isSidebarCollapsed: boolean;
  
  // Overlays & Sheets
  activeOverlay: OverlayType;
  activeSheet: 'none' | 'comments' | 'gifts' | 'share';
  
  // Entity Tracking
  activeProfileId: string | null;
  activeMatchId: string | null;
  activeCourtId: string | null;
  activeClubId: string | null;
  activePostId: string | null;
  activeTournamentId: string | null;
  activeLiveStreamUserId: string | null;
  
  // Specialized states
  pendingStoryMedia: string | null;
  startReelId: string | null;
  isMessageWindowOpen: boolean;
  
  // Actions
  setActiveTab: (tab: TabType) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setActiveOverlay: (overlay: OverlayType) => void;
  setActiveSheet: (sheet: UIState['activeSheet']) => void;
  openProfile: (userId: string) => void;
  closeOverlays: () => void;
  setActivePostId: (postId: string | null) => void;
  setStartReelId: (reelId: string | null) => void;
  setPendingStoryMedia: (media: string | null) => void;
  setActiveMatchId: (matchId: string | null) => void;
  setActiveClubId: (clubId: string | null) => void;
  setIsMessageWindowOpen: (isOpen: boolean) => void;
  setActiveLiveStreamUserId: (userId: string | null) => void;
  
  // Modals
  courtModalMode: 'booking' | 'details' | 'view';
  setCourtModalMode: (mode: 'booking' | 'details' | 'view') => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'feed',
  isSidebarCollapsed: false,
  activeOverlay: 'none',
  activeSheet: 'none',
  
  activeProfileId: null,
  activeMatchId: null,
  activeCourtId: null,
  activeClubId: null,
  activePostId: null,
  activeTournamentId: null,
  activeLiveStreamUserId: null,
  
  pendingStoryMedia: null,
  startReelId: null,
  isMessageWindowOpen: false,
  
  courtModalMode: 'details',

  setActiveTab: (tab) => set({ 
    activeTab: tab,
    activeOverlay: 'none',
    activeProfileId: null,
    activeMatchId: null,
    activeCourtId: null,
    activeClubId: null,
    activePostId: null,
    activeLiveStreamUserId: null,
  }),
  
  setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
  
  setActiveOverlay: (overlay) => set({ activeOverlay: overlay }),
  
  setActiveSheet: (sheet) => set({ activeSheet: sheet }),
  
  openProfile: (userId) => set({ 
    activeProfileId: userId,
    activeOverlay: 'none',
    activeMatchId: null,
    activeCourtId: null
  }),
  
  closeOverlays: () => set({ 
    activeOverlay: 'none', 
    activeSheet: 'none',
    activeProfileId: null,
    activeMatchId: null,
    activeCourtId: null,
    activePostId: null,
    activeClubId: null,
    pendingStoryMedia: null,
    startReelId: null
  }),

  setActivePostId: (postId) => set({ activePostId: postId }),
  setStartReelId: (reelId) => set({ startReelId: reelId }),
  setPendingStoryMedia: (media) => set({ pendingStoryMedia: media }),
  setActiveMatchId: (matchId) => set({ activeMatchId: matchId }),
  setActiveClubId: (clubId) => set({ activeClubId: clubId }),
  setIsMessageWindowOpen: (isOpen) => set({ isMessageWindowOpen: isOpen }),
  setActiveLiveStreamUserId: (userId) => set({ activeLiveStreamUserId: userId }),
  
  setCourtModalMode: (mode) => set({ courtModalMode: mode }),
}));
