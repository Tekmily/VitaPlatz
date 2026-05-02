// © Yusuf Tekmil - All Rights Reserved
import React, { Suspense, lazy, useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';

// import { AppProvider, useAuth, useData, useUI, useSettings } from '@/context/AppContext';
import { AppProvider, useAuth, useData } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { MainLayout } from '@/layout/MainLayout';
import { SportsHubPage } from '@/pages/SportsHubPage';
import { AuthPage } from '@/features/auth/AuthPage';
import { LoadingScreen } from '@/components/LoadingScreen/LoadingScreen';

// Lazy loaded overlays
/*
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

// Admin Panels (Main screen takeovers)
const SuperAdminPanel = lazy(() => import('@/components/AdminPanels/SuperAdmin/SuperAdminPanel').then(m => ({ default: m.SuperAdminPanel })));
const BusinessAdminPanel = lazy(() => import('@/components/AdminPanels/BusinessAdminPanel').then(m => ({ default: m.BusinessAdminPanel })));
const MediaPanel = lazy(() => import('@/components/AdminPanels/MediaPanel').then(m => ({ default: m.MediaPanel })));
const ExpertPanel = lazy(() => import('@/components/AdminPanels/ExpertPanel').then(m => ({ default: m.ExpertPanel })));
*/

/**
 * AppContent: Uygulamanın ana içerik yöneticisi.
 * Auth durumuna göre AuthPage veya MainLayout + SportsHubPage render eder.
 */
const AppContent: React.FC = () => {
  const { 
    isAuthenticated,
    // currentUser,
    isAppLoading
  } = useAuth();

  // const {
  //   users,
  //   clubs,
  //   matches,
  //   courts
  // } = useData();

  const {
    // activeOverlay,
    // activeProfileId,
    // activeMatchId,
    // activeCourtId,
    // activeTournamentId,
    closeOverlays,
    // courtModalMode,
    activeTab
  } = useUIStore();

  // const isAdmin = currentUser && ['admin', 'owner', 'superadmin', 'facility_manager'].includes(currentUser.role);

  // Resolve profile user data
  /*
  const profileUser = React.useMemo(() => {
    if (!activeProfileId && activeOverlay !== 'settings') return null;
    if (activeProfileId === currentUser?.id || (!activeProfileId && activeOverlay === 'settings')) return currentUser;
    return [...users, ...clubs].find(u => u.id === (activeProfileId || '')) as any;
  }, [activeProfileId, activeOverlay, currentUser, users, clubs]);

  const activeMatch = activeMatchId ? matches.find(m => m.id === activeMatchId) : null;
  const activeCourt = activeCourtId ? courts.find(c => c.id === activeCourtId) : null;
  */

  // Security & Cleanup Logic
  useEffect(() => {
    if (!isAuthenticated) return;
    closeOverlays();
  }, [activeTab, isAuthenticated, closeOverlays]);

  if (isAppLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <AuthPage />;

  // Dedicated Admin Panels
  /*
  if (currentUser?.panelType === 'SuperAdminPanel') return <Suspense fallback={<LoadingScreen />}><SuperAdminPanel /></Suspense>;
  if (currentUser?.panelType === 'BusinessAdminPanel') return <Suspense fallback={<LoadingScreen />}><BusinessAdminPanel /></Suspense>;
  if (currentUser?.panelType === 'MediaPanel') return <Suspense fallback={<LoadingScreen />}><MediaPanel /></Suspense>;
  if (currentUser?.panelType === 'ExpertPanel') return <Suspense fallback={<LoadingScreen />}><ExpertPanel /></Suspense>;
  */

  return (
    <MainLayout>
      <SportsHubPage />

      {/* GLOBAL OVERLAYS */}
      {/* 
      <AnimatePresence>
        {activeOverlay === 'ai-scout' && <Suspense fallback={null}><AIScout /></Suspense>}
        {activeOverlay === 'notifs' && <Suspense fallback={null}><Notifications /></Suspense>}
        {activeOverlay === 'newpost' && <Suspense fallback={null}><NewPostOverlay /></Suspense>}
        {activeOverlay === 'feedback' && <Suspense fallback={null}><Feedback /></Suspense>}
        {activeOverlay === 'help-center' && <Suspense fallback={null}><HelpCenter /></Suspense>}
        {activeOverlay === 'membership' && <Suspense fallback={null}><MembershipOverlay /></Suspense>}
        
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

      <Suspense fallback={null}><MessageWindow /></Suspense>
      <Suspense fallback={null}><InsufficientBalanceModal /></Suspense>
      */}
    </MainLayout>
  );
};


export default function App() {
  return (
    <MotionConfig transition={{ type: "spring", stiffness: 300, damping: 30 }}>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </MotionConfig>
  );
}
