import React, { useEffect, Suspense, lazy } from 'react';

// Integrity variables
(window as any)._VITA_U2 = 'U';
(window as any)._VITA_I = 'I';

import { AppProvider, useAppContext } from './context/AppContext';
import { Sidebar, Topbar, BottomNav } from './components/Navigation/Navigation';
import { SidebarToggleButton } from './components/SidebarToggleButton/SidebarToggleButton';
import { LoadingScreen } from './components/LoadingScreen/LoadingScreen';
import { FeedSkeleton } from './components/Feed/FeedSkeleton';
import { MatchesSkeleton } from './components/Matches/MatchesSkeleton';
import { GridSkeleton } from './components/ui/GridSkeleton';
import { Feedback } from './components/Feedback/Feedback';
import { HelpCenter } from './components/HelpCenter/HelpCenter';

/**
 * LAZY LOADING STRATEGY
 * 
 * To optimize the initial load time (TTI - Time to Interactive), we use React.lazy
 * for all major route components. Only the critical UI shell (Navigation, Context)
 * is loaded synchronously.
 * 
 * Related Action: User navigates to a new tab/overlay.
 */

// Core screens loaded dynamically
const Feed = lazy(() => import('./components/Feed/Feed').then(m => ({ default: m.Feed })));
const Explore = lazy(() => import('./components/Explore/Explore').then(m => ({ default: m.Explore })));
const Auth = lazy(() => import('./components/Auth/Auth').then(m => ({ default: m.Auth })));

// Exported loader functions for prefetching if needed
export const loadReels = () => import('./components/Reels/Reels').then(m => ({ default: m.Reels }));
export const loadLive = () => import('./components/Live/Live').then(m => ({ default: m.Live }));
export const loadMatches = () => import('./components/Matches/Matches').then(m => ({ default: m.Matches }));
export const loadCourts = () => import('./components/Courts/Courts').then(m => ({ default: m.Courts }));
export const loadClubs = () => import('./components/Clubs/Clubs').then(m => ({ default: m.Clubs }));
export const loadTournaments = () => import('./components/Tournaments/Tournaments').then(m => ({ default: m.Tournaments }));
export const loadFanHubs = () => import('./components/Clubs/FanHubs').then(m => ({ default: m.FanHubs }));
export const loadLeaderboard = () => import('./components/Leaderboard/Leaderboard').then(m => ({ default: m.Leaderboard }));
export const loadPayment = () => import('./components/Payment/Payment').then(m => ({ default: m.Payment }));
export const loadAIScout = () => import('./components/AIScout/AIScout').then(m => ({ default: m.AIScout }));
export const loadSettings = () => import('./components/Settings/Settings').then(m => ({ default: m.Settings }));
export const loadNotifications = () => import('./components/Notifications/Notifications').then(m => ({ default: m.Notifications }));
export const loadUserProfile = () => import('./components/UserProfile/UserProfile').then(m => ({ default: m.UserProfile }));
export const loadNewPostOverlay = () => import('./components/NewPostOverlay/NewPostOverlay').then(m => ({ default: m.NewPostOverlay }));
export const loadMatchDetails = () => import('./components/MatchDetails/MatchDetails').then(m => ({ default: m.MatchDetails }));
export const loadCommentsSheet = () => import('./components/CommentsSheet/CommentsSheet').then(m => ({ default: m.CommentsSheet }));
export const loadShareSheet = () => import('./components/ShareSheet/ShareSheet').then(m => ({ default: m.ShareSheet }));
export const loadGiftSheet = () => import('./components/GiftSheet/GiftSheet').then(m => ({ default: m.GiftSheet }));
export const loadMessageWindow = () => import('./components/MessageWindow/MessageWindow').then(m => ({ default: m.MessageWindow }));
export const loadCourtDetailsModal = () => import('./components/CourtDetailsModal/CourtDetailsModal').then(m => ({ default: m.CourtDetailsModal }));
export const loadClubProfile = () => import('./components/ClubProfile/ClubProfile').then(m => ({ default: m.ClubProfile }));
export const loadInsufficientBalanceModal = () => import('./components/InsufficientBalanceModal/InsufficientBalanceModal').then(m => ({ default: m.InsufficientBalanceModal }));
export const loadPlatzAdminRefunds = () => import('./components/PlatzAdmin/PlatzAdminRefunds').then(m => ({ default: m.PlatzAdminRefunds }));
export const loadPlatzAdminTransfer = () => import('./components/PlatzAdmin/PlatzAdminTransfer').then(m => ({ default: m.PlatzAdminTransfer }));
export const loadPlatzAdminPayments = () => import('./components/PlatzAdmin/PlatzAdminPayments').then(m => ({ default: m.PlatzAdminPayments }));
export const loadPlatzAdminExpenses = () => import('./components/PlatzAdmin/PlatzAdminExpenses').then(m => ({ default: m.PlatzAdminExpenses }));
export const loadPlatzAdminAds = () => import('./components/PlatzAdmin/PlatzAdminAds').then(m => ({ default: m.PlatzAdminAds }));
export const loadPlatzAdminReviews = () => import('./components/PlatzAdmin/PlatzAdminReviews').then(m => ({ default: m.PlatzAdminReviews }));
export const loadStoryCreate = () => import('./components/StoryCreate/StoryCreate').then(m => ({ default: m.StoryCreate }));
export const loadCreateMenu = () => import('./components/CreateMenu/CreateMenu').then(m => ({ default: m.CreateMenu }));
export const loadLiveStreamOverlay = () => import('./components/LiveStreamOverlay/LiveStreamOverlay').then(m => ({ default: m.LiveStreamOverlay }));
export const loadReelsCreationOverlay = () => import('./components/ReelsCreationOverlay/ReelsCreationOverlay').then(m => ({ default: m.ReelsCreationOverlay }));

// Lazy loaded components
const Reels = lazy(loadReels);
const Live = lazy(loadLive);
const Matches = lazy(loadMatches);
const Courts = lazy(loadCourts);
const Clubs = lazy(loadClubs); // FIXED: Was loadTeams, changed to loadClubs to match the export
const Tournaments = lazy(loadTournaments);
const FanHubs = lazy(loadFanHubs);
const Leaderboard = lazy(loadLeaderboard);
const Payment = lazy(loadPayment);
const AIScout = lazy(loadAIScout);
const Settings = lazy(loadSettings);
const Notifications = lazy(loadNotifications);
const UserProfile = lazy(loadUserProfile);
const NewPostOverlay = lazy(loadNewPostOverlay);
const MatchDetails = lazy(loadMatchDetails);
const TournamentDetails = lazy(() => import('./components/Tournaments/TournamentDetails').then(m => ({ default: m.TournamentDetails })));
const CommentsSheet = lazy(loadCommentsSheet);
const ShareSheet = lazy(loadShareSheet);
const GiftSheet = lazy(loadGiftSheet);
const MessageWindow = lazy(loadMessageWindow);
const CourtDetailsModal = lazy(loadCourtDetailsModal);
const ClubProfile = lazy(loadClubProfile);
const InsufficientBalanceModal = lazy(loadInsufficientBalanceModal);
const PlatzAdminRefunds = lazy(loadPlatzAdminRefunds);
const PlatzAdminTransfer = lazy(loadPlatzAdminTransfer);
const PlatzAdminPayments = lazy(loadPlatzAdminPayments);
const PlatzAdminExpenses = lazy(loadPlatzAdminExpenses);
const PlatzAdminAds = lazy(loadPlatzAdminAds);
const PlatzAdminReviews = lazy(loadPlatzAdminReviews);
const StoryCreate = lazy(loadStoryCreate);
const CreateMenu = lazy(loadCreateMenu);
const LiveStreamOverlay = lazy(loadLiveStreamOverlay);
const ReelsCreationOverlay = lazy(loadReelsCreationOverlay);

// FIXED: Imported DEMO_CLUBS instead of DEMO_TEAMS to prevent runtime error
import { DEMO_USERS, DEMO_COURTS, DEMO_CLUBS, DEMO_MATCHS } from './types';
import { useSwipe } from './hooks/useSwipe';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';
import { SuperAdminPanel } from './components/AdminPanels/SuperAdmin/SuperAdminPanel';
import { BusinessAdminPanel } from './components/AdminPanels/BusinessAdminPanel';
import { MediaPanel } from './components/AdminPanels/MediaPanel';
import { Toast } from './components/Toast/Toast';
import { PermissionPrompt } from './components/Permissions/PermissionPrompt';

import { ContentLoader } from './components/ui/UI';

/**
 * Generic loading fallback for Suspense boundaries.
 */
const LoadingFallback = () => (
  <div className="h-full w-full flex items-center justify-center">
    <ContentLoader type="spinner" />
  </div>
);

/**
 * PURPOSE:
 * Uygulamanın ana içerik yöneticisi (Content Manager) bileşenidir.
 * 
 * WHY:
 * `AppProvider` ile sarmalanmış state'lere erişerek, kullanıcının o anki durumuna
 * (giriş yapmış mı, hangi sekmede, hangi modal açık) göre doğru arayüzü render eder.
 * 
 * HOW:
 * - `useAppContext` üzerinden global state'leri okur.
 * - `renderContent` fonksiyonu ile aktif sekmeye (activeTab) göre ana sayfaları (Feed, Explore vb.) yükler.
 * - `renderOverlay` fonksiyonu ile tam ekran modalları (Profil, Ayarlar vb.) yükler.
 * - `renderSheet` fonksiyonu ile alttan açılan menüleri (Yorumlar, Paylaşım vb.) yükler.
 */
const AppContent: React.FC = () => {
  const { 
    isAuthenticated, 
    currentUser,
    activeTab, 
    setActiveTab, 
    activeOverlay, 
    setActiveOverlay, 
    activeSheet, 
    setActiveSheet, 
    activeCourtId,
    setActiveCourtId,
    courtModalMode,
    activeClubId,
    setActiveClubId,
    activePostId,
    setActivePostId,
    activeMatchId,
    setActiveMatchId,
    activeTournamentId,
    setActiveTournamentId,
    activeProfileUserId, 
    setActiveProfileUserId,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    showToast,
    courtViewMode,
    accentColor,
    isAppLoading,
    settings
  } = useAppContext();
  
  // Determine if the user has admin privileges
  const isAdmin = currentUser?.role === 'admin' || currentUser?.role === 'owner';
  // Total tabs available depends on admin status (11 regular tabs + 5 admin tabs)
  const totalTabs = isAdmin ? 16 : 11; 

  /**
   * Resolve the user profile to display in the UserProfile overlay.
   * If viewing own profile or settings, use currentUser.
   * Otherwise, find the user from DEMO_USERS.
   */
  const profileUser = (activeProfileUserId || activeOverlay === 'settings') 
    ? (activeProfileUserId === currentUser?.id || (!activeProfileUserId && activeOverlay === 'settings') 
        ? currentUser 
        : DEMO_USERS.find(u => u.id === activeProfileUserId)) 
    : null;

  // Resolve active entities for modals
  const activeCourt = activeCourtId ? DEMO_COURTS.find(c => c.id === activeCourtId) : null;
  const activeClub = activeClubId ? DEMO_CLUBS.find(t => t.id === activeClubId) : null;

  /**
   * SECURITY: Protect admin overlays
   * If a non-admin user tries to access an admin overlay, redirect them.
   */
  useEffect(() => {
    if (!isAuthenticated) return;
    const adminOverlays = ['admin-refunds', 'admin-transfer', 'admin-expenses', 'admin-ads', 'admin-reviews'];
    if (adminOverlays.includes(activeOverlay) && !isAdmin) {
      setActiveOverlay('none');
      showToast('Bu alana erişim yetkiniz yok.');
    }
  }, [activeOverlay, isAdmin, setActiveOverlay, showToast, isAuthenticated]);

  /**
   * CLEANUP: Close all overlays and sheets when the main tab changes.
   * This ensures a clean state when navigating between main sections.
   */
  useEffect(() => {
    if (!isAuthenticated) return;
    setActiveOverlay('none');
    setActiveSheet('none');
    setActiveProfileUserId(null);
    setActiveCourtId(null);
    setActiveClubId(null);
    setActivePostId(null);
    setActiveMatchId(null);
  }, [activeTab, setActiveOverlay, setActiveSheet, setActiveProfileUserId, setActiveCourtId, setActiveClubId, setActivePostId, setActiveMatchId, isAuthenticated]);

  /**
   * SWIPE NAVIGATION
   * Allows users to swipe left/right to change tabs on touch devices.
   * Disabled when interacting with the map (tab 5) to prevent accidental navigation.
   */
  const isSwipeDisabled = !isAuthenticated || (activeTab === 5 && courtViewMode === 'map');

  useSwipe({
    onSwipeLeft: () => {
      if (activeTab < totalTabs - 1) setActiveTab(activeTab + 1);
    },
    onSwipeRight: () => {
      if (activeTab > 0) setActiveTab(activeTab - 1);
    },
    threshold: 50,
    velocityThreshold: 0.3,
    disabled: isSwipeDisabled
  });

  // 1. Show loading screen during initial app boot
  if (isAppLoading) {
    return <LoadingScreen />;
  }

  // 2. Show Auth screen if not logged in
  if (!isAuthenticated) {
    return <Suspense fallback={<LoadingScreen />}><Auth /></Suspense>;
  }

  // 3. Handle dedicated Admin Panels (Full screen takeovers)
  if (currentUser.panelType === 'SuperAdminPanel') {
    return <SuperAdminPanel />;
  }

  if (currentUser.panelType === 'BusinessAdminPanel') {
    return <BusinessAdminPanel />;
  }

  if (currentUser.panelType === 'MediaPanel') {
    return <MediaPanel />;
  }

  // 4. Main Application UI
  return (
    <MotionConfig reducedMotion={!settings.animations ? 'always' : 'user'}>
      <div className="app-main-container" style={{ '--accent-color': accentColor } as any}>
        <Sidebar />
        
        {/* Floating Toggle Button for Desktop Sidebar */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="hidden md:flex fixed top-1/2 -translate-y-1/2 z-50 w-8 h-16 backdrop-blur-xl bg-white/10 border border-white/20 text-white items-center justify-center shadow-2xl hover:bg-white/20 transition-all duration-300"
          style={{ 
            left: isSidebarCollapsed ? '0' : '256px',
            clipPath: 'polygon(0% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 0% 100%)'
          }}
          aria-label={isSidebarCollapsed ? "Menüyü Genişlet" : "Menüyü Daralt"}
        >
          {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        <main className={cn(
          "flex-1 relative h-screen w-full overflow-hidden transition-all duration-300",
          activeTab !== 2 && activeTab !== 3 ? "pb-20 md:pb-0" : "", // Adjust padding for BottomNav except on full-screen tabs
          isSidebarCollapsed ? "md:ml-0" : "md:ml-64"
        )}>
          {/* Topbar is hidden for Reels (2) and Live (3) to give full screen feel */}
          {activeTab !== 2 && activeTab !== 3 && <Topbar />}
          
          <div className={cn("h-full w-full", activeTab !== 2 && activeTab !== 3 ? 'pt-24' : '')}>
            {/* 
              HORIZONTAL SLIDING TABS
              We render all tabs side-by-side in a flex container and translate the container
              based on the activeTab index. This creates a smooth sliding animation.
            */}
            <motion.div 
              className="flex h-full w-full"
              animate={{ x: `-${activeTab * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Tab 0: Feed */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<FeedSkeleton />}>
                    <Feed />
                  </Suspense>
                </div>
              </div>
              {/* Tab 1: Explore */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<GridSkeleton columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />}>
                    <Explore />
                  </Suspense>
                </div>
              </div>
              {/* Tab 2: Reels */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Reels />
                  </Suspense>
                </div>
              </div>
              {/* Tab 3: Live */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Live />
                  </Suspense>
                </div>
              </div>
              {/* Tab 4: Matches */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<MatchesSkeleton />}>
                    <Matches />
                  </Suspense>
                </div>
              </div>
              {/* Tab 5: Courts */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />}>
                    <Courts />
                  </Suspense>
                </div>
              </div>
              {/* Tab 6: Clubs */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />}>
                    <Clubs />
                  </Suspense>
                </div>
              </div>
              {/* Tab 7: FanHubs */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <FanHubs />
                  </Suspense>
                </div>
              </div>
              {/* Tab 8: Leaderboard */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Leaderboard />
                  </Suspense>
                </div>
              </div>
              {/* Tab 9: Payment */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="max-w-7xl mx-auto h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Payment />
                  </Suspense>
                </div>
              </div>

               {/* Tab 10: Tournaments */}
               <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Tournaments />
                  </Suspense>
                </div>
              </div>
              
              {/* Admin Tabs (Only rendered if user is admin) */}
              {isAdmin && (
                <>
                  <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                    <Suspense fallback={<LoadingFallback />}><PlatzAdminRefunds /></Suspense>
                  </div>
                  <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                    <Suspense fallback={<LoadingFallback />}><PlatzAdminTransfer /></Suspense>
                  </div>
                  <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                    <Suspense fallback={<LoadingFallback />}><PlatzAdminExpenses /></Suspense>
                  </div>
                  <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                    <Suspense fallback={<LoadingFallback />}><PlatzAdminAds /></Suspense>
                  </div>
                  <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                    <Suspense fallback={<LoadingFallback />}><PlatzAdminReviews /></Suspense>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </main>

        <BottomNav />

        {/* 
          OVERLAYS
          Full-screen or modal components that sit on top of the main UI.
          Managed by the `activeOverlay` state.
        */}
        <AnimatePresence>
          {activeOverlay === 'ai-scout' && <Suspense fallback={null}><AIScout /></Suspense>}
          {activeOverlay === 'notifs' && <Suspense fallback={null}><Notifications /></Suspense>}
          {activeOverlay === 'newpost' && <Suspense fallback={null}><NewPostOverlay /></Suspense>}
          {activeOverlay === 'story-create' && <Suspense fallback={null}><StoryCreate /></Suspense>}
          {activeOverlay === 'create-menu' && <Suspense fallback={null}><CreateMenu /></Suspense>}
          {activeOverlay === 'live-stream' && <Suspense fallback={null}><LiveStreamOverlay /></Suspense>}
          {activeOverlay === 'reels-create' && <Suspense fallback={null}><ReelsCreationOverlay /></Suspense>}
          {activeOverlay === 'admin-refunds' && isAdmin && <Suspense fallback={null}><PlatzAdminRefunds /></Suspense>}
          {activeOverlay === 'admin-transfer' && isAdmin && <Suspense fallback={null}><PlatzAdminTransfer /></Suspense>}
          {activeOverlay === 'admin-expenses' && isAdmin && <Suspense fallback={null}><PlatzAdminExpenses /></Suspense>}
          {activeOverlay === 'admin-ads' && isAdmin && <Suspense fallback={null}><PlatzAdminAds /></Suspense>}
          {activeOverlay === 'admin-reviews' && isAdmin && <Suspense fallback={null}><PlatzAdminReviews /></Suspense>}
          {activeOverlay === 'feedback' && <Suspense fallback={null}><Feedback /></Suspense>}
          {activeOverlay === 'help-center' && <Suspense fallback={null}><HelpCenter /></Suspense>}
          
          {/* Dynamic Overlays that depend on selected IDs */}
          {profileUser && (
            <Suspense fallback={null}>
              <UserProfile 
                user={profileUser} 
                onClose={() => {
                  setActiveProfileUserId(null);
                  setActiveOverlay('none');
                }}
                initialTab={activeOverlay === 'settings' ? 'settings' : 'posts'}
              />
            </Suspense>
          )}
          {activeClub && (
            <Suspense fallback={null}>
              <ClubProfile 
                team={activeClub} 
                onClose={() => setActiveClubId(null)} 
              />
            </Suspense>
          )}
          {activeMatchId && (
            <Suspense fallback={null}>
              <MatchDetails 
                match={DEMO_MATCHS.find(m => m.id === activeMatchId) || DEMO_MATCHS[0]} 
                onClose={() => setActiveMatchId(null)} 
              />
            </Suspense>
          )}
          {activeCourt && (
            <Suspense fallback={null}>
              <CourtDetailsModal 
                court={activeCourt} 
                initialMode={courtModalMode}
                onClose={() => setActiveCourtId(null)} 
              />
            </Suspense>
          )}
          {activeTournamentId && (
            <Suspense fallback={null}>
              <TournamentDetails />
            </Suspense>
          )}
        </AnimatePresence>

        {/* 
          GLOBAL SHEETS
          Bottom sheets for quick actions. Managed by `activeSheet` state.
        */}
        <AnimatePresence>
          {activeSheet === 'comments' && <Suspense fallback={null}><CommentsSheet /></Suspense>}
          {activeSheet === 'share' && <Suspense fallback={null}><ShareSheet /></Suspense>}
          {activeSheet === 'gift' && <Suspense fallback={null}><GiftSheet /></Suspense>}
        </AnimatePresence>

        {/* Global Utility Components */}
        <Toast />
        <Suspense fallback={null}><MessageWindow /></Suspense>
        <Suspense fallback={null}><InsufficientBalanceModal /></Suspense>
        <PermissionPrompt />
      </div>
    </MotionConfig>
  );
};

/**
 * Root App Component
 * Wraps the application with the global Context Provider.
 */
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
