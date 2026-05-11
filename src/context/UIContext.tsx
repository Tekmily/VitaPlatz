// © Yusuf Tekmil - All Rights Reserved
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useUIStore } from '@/store/useUIStore';
import { OverlayType } from '@/types';
export type { OverlayType };

export type SheetType = 'none' | 'comments' | 'share' | 'gift' | 'match' | 'court';

interface UIContextType {
  activeTab: number;
  setActiveTab: (tab: number) => void;
  activeOverlay: OverlayType;
  setActiveOverlay: (overlay: OverlayType) => void;
  activeSheet: SheetType;
  setActiveSheet: (sheet: SheetType) => void;
  
  // Permissions
  permissions: Record<string, 'granted' | 'denied' | 'prompt'>;
  requestPermission: (permission: string) => Promise<boolean>;
  activePermissionRequest: string | null;
  setActivePermissionRequest: (permission: string | null) => void;
  hasBeenDismissedPermissions: boolean;
  setHasBeenDismissedPermissions: (val: boolean) => void;
  
  // Story
  pendingStoryMedia: string | null;
  setPendingStoryMedia: (media: string | null) => void;
  
  // Active IDs
  activeCourtId: string | null;
  setActiveCourtId: (id: string | null) => void;
  courtModalMode: 'details' | 'booking';
  setCourtModalMode: (mode: 'details' | 'booking') => void;
  activeClubId: string | null;
  setActiveClubId: (id: string | null) => void;
  activePostId: string | null;
  setActivePostId: (id: string | null) => void;
  startReelId: string | null;
  setStartReelId: (id: string | null) => void;
  activeMatchId: string | null;
  setActiveMatchId: (id: string | null) => void;
  activeTournamentId: string | null;
  setActiveTournamentId: (id: string | null) => void;
  activeBookingId: string | null;
  setActiveBookingId: (id: string | null) => void;
  
  // Profile
  activeProfileUserId: string | null;
  setActiveProfileUserId: (userId: string | null) => void;
  activeProfileTab: string;
  setActiveProfileTab: (tab: string) => void;
  
  // Sidebar
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (val: boolean) => void;
  
  // Map/List View
  courtViewMode: 'list' | 'map';
  setCourtViewMode: (mode: 'list' | 'map') => void;

  // Messaging UI
  isMessageWindowOpen: boolean;
  setIsMessageWindowOpen: (isOpen: boolean) => void;
  closeOverlays: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { openProfile, closeOverlays: storeCloseOverlays, activeProfileId } = useUIStore();
  const [activeTab, setActiveTab] = useState(0);
  const [activeOverlay, setActiveOverlay] = useState<OverlayType>('none');
  const [activeSheet, setActiveSheet] = useState<SheetType>('none');
  const [activeCourtId, setActiveCourtId] = useState<string | null>(null);
  const [courtModalMode, setCourtModalMode] = useState<'details' | 'booking'>('details');
  const [activeClubId, setActiveClubId] = useState<string | null>(null);
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [startReelId, setStartReelId] = useState<string | null>(null);
  const [activeMatchId, setActiveMatchId] = useState<string | null>(null);
  const [activeTournamentId, setActiveTournamentId] = useState<string | null>(null);
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState('posts');
  const [courtViewMode, setCourtViewMode] = useState<'list' | 'map'>('list');
  const [isMessageWindowOpen, setIsMessageWindowOpen] = useState(false);
  
  // Permissions State
  const [permissions, setPermissions] = useState<Record<string, 'granted' | 'denied' | 'prompt'>>({
    camera: 'prompt',
    microphone: 'prompt',
    location: 'prompt',
    notifications: 'prompt'
  });
  const [activePermissionRequest, setActivePermissionRequest] = useState<string | null>(null);
  const [hasBeenDismissedPermissions, setHasBeenDismissedPermissions] = useState(false);
  
  // Story State
  const [pendingStoryMedia, setPendingStoryMedia] = useState<string | null>(null);

  const requestPermission = async (permission: string): Promise<boolean> => {
    setActivePermissionRequest(permission);
    // Mocking permission request
    return new Promise((resolve) => {
      setTimeout(() => {
        setPermissions(prev => ({ ...prev, [permission]: 'granted' }));
        setActivePermissionRequest(null);
        resolve(true);
      }, 1000);
    });
  };
  
  const [internalActiveProfileUserId, setInternalActiveProfileUserId] = useState<string | null>(null);

  const setActiveProfileUserId = useCallback((userId: string | null) => {
    setInternalActiveProfileUserId(userId);
    if (userId) {
      openProfile(userId);
      window.history.pushState({ profileId: userId }, '', `/profile/${userId}`);
    } else {
      storeCloseOverlays();
      window.history.pushState({}, '', `/`);
    }
  }, [openProfile, storeCloseOverlays]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const path = window.location.pathname;
      if (path.startsWith('/profile/')) {
        setInternalActiveProfileUserId(path.split('/')[2]);
      } else {
        setInternalActiveProfileUserId(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    if (window.location.pathname.startsWith('/profile/')) {
      setInternalActiveProfileUserId(window.location.pathname.split('/')[2]);
    }
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const closeOverlays = useCallback(() => {
    setActiveOverlay('none');
    setActiveSheet('none');
    setInternalActiveProfileUserId(null);
    setActiveMatchId(null);
    setActiveCourtId(null);
    setActivePostId(null);
    setActiveClubId(null);
    setPendingStoryMedia(null);
    setStartReelId(null);
  }, []);
  
  return (
    <UIContext.Provider value={{
      activeTab, setActiveTab,
      activeOverlay, setActiveOverlay,
      activeSheet, setActiveSheet,
      permissions, requestPermission, activePermissionRequest, setActivePermissionRequest, hasBeenDismissedPermissions, setHasBeenDismissedPermissions,
      pendingStoryMedia, setPendingStoryMedia,
      activeCourtId, setActiveCourtId,
      courtModalMode, setCourtModalMode,
      activeClubId, setActiveClubId,
      activePostId, setActivePostId,
      startReelId, setStartReelId,
      activeMatchId, setActiveMatchId,
      activeTournamentId, setActiveTournamentId,
      activeBookingId, setActiveBookingId,
      activeProfileUserId: activeProfileId, setActiveProfileUserId,
      activeProfileTab, setActiveProfileTab,
      isSidebarCollapsed, setIsSidebarCollapsed,
      courtViewMode, setCourtViewMode,
      isMessageWindowOpen, setIsMessageWindowOpen,
      closeOverlays
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI must be used within UIProvider');
  return context;
};
