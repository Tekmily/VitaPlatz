// © Yusuf Tekmil - All Rights Reserved
import React, { Suspense, lazy, useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';

import { AppProvider, useAuth, useData, useSettings } from '@/context/AppContext';
import { SocketProvider } from '@/context/SocketContext';
import { useUIStore } from '@/store/useUIStore';
import { MainLayout } from '@/layout/MainLayout';
import { SportsHubPage } from '@/pages/SportsHubPage';
import { AuthPage } from '@/features/auth/AuthPage';
import { LoadingScreen } from '@/components/LoadingScreen/LoadingScreen';

// Lazy loaded overlays
const UserProfile = lazy(() => import('@/components/UserProfile/UserProfile').then(m => ({ default: m.UserProfile })));
const AIScout = lazy(() => import('@/components/AIScout/AIScout').then(m => ({ default: m.AIScout })));
const Notifications = lazy(() => import('@/components/Notifications/Notifications').then(m => ({ default: m.Notifications })));
const NewPostOverlay = lazy(() => import('@/components/NewPostOverlay/NewPostOverlay').then(m => ({ default: m.NewPostOverlay })));
const MatchDetails = lazy(() => import('@/components/MatchDetails/MatchDetails').then(m => ({ default: m.MatchDetails })));
const TournamentDetails = lazy(() => import('@/components/Tournaments/TournamentDetails').then(m => ({ default: m.TournamentDetails })));
const CourtDetailsModal = lazy(() => import('@/components/CourtDetailsModal/CourtDetailsModal').then(m => ({ default: m.CourtDetailsModal })));
const InsufficientBalanceModal = lazy(() => import('@/components/InsufficientBalanceModal/InsufficientBalanceModal').then(m => ({ default: m.InsufficientBalanceModal })));
const Feedback = lazy(() => import('@/components/Feedback/Feedback').then(m => ({ default: m.Feedback })));
const HelpCenter = lazy(() => import('@/components/HelpCenter/HelpCenter').then(m => ({ default: m.HelpCenter })));
const MessageWindow = lazy(() => import('@/components/MessageWindow/MessageWindow').then(m => ({ default: m.MessageWindow })));
const MembershipOverlay = lazy(() => import('@/components/Membership/MembershipOverlay').then(m => ({ default: m.MembershipOverlay })));
const VideoEditorOverlay = lazy(() => import('@/components/VideoEditor/VideoEditor').then(m => ({ default: m.VideoEditor })));
const CreateMenu = lazy(() => import('@/components/CreateMenu/CreateMenu').then(m => ({ default: m.CreateMenu })));
const ReelsCreationOverlay = lazy(() => import('@/components/ReelsCreationOverlay/ReelsCreationOverlay').then(m => ({ default: m.ReelsCreationOverlay })));
const StoryCreate = lazy(() => import('@/components/StoryCreate/StoryCreate').then(m => ({ default: m.StoryCreate })));
const LiveStreamOverlay = lazy(() => import('@/components/LiveStreamOverlay/LiveStreamOverlay').then(m => ({ default: m.LiveStreamOverlay })));
const ClubDetailsOverlay = lazy(() => import('@/components/ClubDetailsOverlay/ClubDetailsOverlay').then(m => ({ default: m.ClubDetailsOverlay })));
const ClubChatOverlay = lazy(() => import('@/components/Clubs/ClubChatOverlay').then(m => ({ default: m.ClubChatOverlay })));

// Admin Panels (Main screen takeovers)
const SuperAdminPanel = lazy(() => import('@/components/AdminPanels/SuperAdmin/SuperAdminPanel').then(m => ({ default: m.SuperAdminPanel })));
const BusinessAdminPanel = lazy(() => import('@/components/AdminPanels/BusinessAdminPanel').then(m => ({ default: m.BusinessAdminPanel })));
const MediaPanel = lazy(() => import('@/components/AdminPanels/MediaPanel').then(m => ({ default: m.MediaPanel })));
const ExpertPanel = lazy(() => import('@/components/AdminPanels/ExpertPanel').then(m => ({ default: m.ExpertPanel })));

/**
 * AppContent: Uygulamanın ana içerik yöneticisi.
 * Auth durumuna göre AuthPage veya MainLayout + SportsHubPage render eder.
 */
const AppContent: React.FC = () => {
  const { 
    isAuthenticated,
    currentUser,
    isAppLoading: isAuthLoading
  } = useAuth();

  const {
    users,
    clubs,
    matches,
    courts,
    isAppLoading: isDataLoading
  } = useData();

  const {
    activeOverlay,
    activeProfileId,
    activeMatchId,
    activeCourtId,
    activeTournamentId,
    activeClubId,
    closeOverlays,
    courtModalMode,
    activeTab
  } = useUIStore();

  const isAdmin = currentUser && ['admin', 'owner', 'superadmin', 'facility_manager'].includes(currentUser.role);

  // Resolve profile user data
  const profileUser = React.useMemo(() => {
    if (!activeProfileId && activeOverlay !== 'settings') return null;
    if (activeProfileId === currentUser?.id || (!activeProfileId && activeOverlay === 'settings')) return currentUser;
    let foundUser = [...users, ...clubs].find(u => u.id === (activeProfileId || ''));
    if (!foundUser && activeProfileId) {
      foundUser = {
        id: activeProfileId,
        name: activeProfileId,
        username: activeProfileId.toLowerCase().replace(/\\s+/g, '_'),
        avatar: `https://i.pravatar.cc/150?u=${activeProfileId}`,
        branch: 'Football',
        role: 'user',
        followers: Math.floor(Math.random() * 1000),
        following: Math.floor(Math.random() * 500),
        biography: 'Mock kullanici profili.',
        location: 'Istanbul, TR',
        verified: false,
      } as any;
    }
    return foundUser as any;
  }, [activeProfileId, activeOverlay, currentUser, users, clubs]);

  const activeMatch = activeMatchId ? matches.find(m => m.id === activeMatchId) : null;
  let activeCourt = activeCourtId ? courts.find(c => c.id === activeCourtId) : null;
  if (!activeCourt && activeCourtId === 'ex-1') {
      activeCourt = {
      id: 'ex-1',
      name: 'Örnek Halı Saha (Test)',
      location: 'Bakırköy, İstanbul',
      lat: 41.0082,
      lng: 28.9784,
      price: 300,
      currency: 'TRY',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=600&auto=format&fit=crop',
      occupancy: 2,
      sport: 'Football',
      description: 'Harika bir halı saha.',
      maxPlayers: 14,
      positions: {}
    } as any;
  }
  if (!activeCourt && activeCourtId === 'ex-2') {
      activeCourt = {
      id: 'ex-2',
      name: 'Örnek Basketbol Sahası (Test)',
      location: 'Kadıköy, İstanbul',
      lat: 41.0082,
      lng: 28.9784,
      price: 200,
      currency: 'TRY',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=600&auto=format&fit=crop',
      occupancy: 5,
      sport: 'Basketball',
      description: 'Profesyonel parke saha.',
      maxPlayers: 10,
      positions: {}
    } as any;
  }


  const { activeTab: storeActiveTab } = useUIStore();
  
  // Security & Cleanup Logic
  useEffect(() => {
    if (!isAuthenticated) return;
    closeOverlays();
  }, [storeActiveTab, isAuthenticated, closeOverlays]);

  if (isAuthLoading || isDataLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <AuthPage />;

  // Dedicated Admin Panels
  if (currentUser?.panelType === 'SuperAdminPanel') return <Suspense fallback={<LoadingScreen />}><SuperAdminPanel /></Suspense>;
  if (currentUser?.panelType === 'BusinessAdminPanel') return <Suspense fallback={<LoadingScreen />}><BusinessAdminPanel /></Suspense>;
  if (currentUser?.panelType === 'MediaPanel') return <Suspense fallback={<LoadingScreen />}><MediaPanel /></Suspense>;
  if (currentUser?.panelType === 'ExpertPanel') return <Suspense fallback={<LoadingScreen />}><ExpertPanel /></Suspense>;

  return (
    <MainLayout>
      <SportsHubPage />

      {/* GLOBAL OVERLAYS */}
      <AnimatePresence>
        {activeOverlay === 'ai-scout' && <Suspense fallback={null}><AIScout /></Suspense>}
        {activeOverlay === 'notifs' && <Suspense fallback={null}><Notifications /></Suspense>}
        {activeOverlay === 'messaging' && <Suspense fallback={null}><MessageWindow /></Suspense>}
        {activeOverlay === 'newpost' && <Suspense fallback={null}><NewPostOverlay /></Suspense>}
        {activeOverlay === 'feedback' && <Suspense fallback={null}><Feedback /></Suspense>}
        {activeOverlay === 'help-center' && <Suspense fallback={null}><HelpCenter /></Suspense>}
        {activeOverlay === 'membership' && <Suspense fallback={null}><MembershipOverlay /></Suspense>}
        {activeOverlay === 'video-editor' && <Suspense fallback={null}><VideoEditorOverlay onClose={closeOverlays} /></Suspense>}
        {activeOverlay === 'create-menu' && <Suspense fallback={null}><CreateMenu /></Suspense>}
        {activeOverlay === 'reels-create' && <Suspense fallback={null}><ReelsCreationOverlay /></Suspense>}
        {activeOverlay === 'story-create' && <Suspense fallback={null}><StoryCreate /></Suspense>}
        {activeOverlay === 'live-stream' && <Suspense fallback={null}><LiveStreamOverlay /></Suspense>}
        {activeOverlay === 'club-details' && <Suspense fallback={null}><ClubDetailsOverlay /></Suspense>}
        {activeOverlay === 'club-chat' && <Suspense fallback={null}><ClubChatOverlay clubId={activeClubId || ''} /></Suspense>}
        
        {profileUser && (
          <Suspense fallback={null}>
            <UserProfile 
              user={profileUser} 
              onClose={() => {
                closeOverlays();
              }}
              initialTab={activeOverlay === 'settings' ? 'settings' : 'posts'}
            />
          </Suspense>
        )}

        {activeMatch && (
          <Suspense fallback={null}>
            <MatchDetails match={activeMatch} onClose={() => closeOverlays()} />
          </Suspense>
        )}

        {activeCourt && (
          <Suspense fallback={null}>
            <CourtDetailsModal 
              court={activeCourt} 
              initialMode={courtModalMode}
              onClose={() => closeOverlays()} 
            />
          </Suspense>
        )}

        {activeTournamentId && (
          <Suspense fallback={null}>
            <TournamentDetails />
          </Suspense>
        )}
      </AnimatePresence>

      {/* Global Utilities */}
      <Suspense fallback={null}><InsufficientBalanceModal /></Suspense>
    </MainLayout>
  );
};

export default function App() {
  return (
    <MotionConfig transition={{ type: "spring", stiffness: 300, damping: 30 }}>
      <AppProvider>
        <SocketProvider>
          <AppContent />
        </SocketProvider>
      </AppProvider>
    </MotionConfig>
  );
}
