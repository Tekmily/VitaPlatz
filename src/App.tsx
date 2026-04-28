// © Yusuf Tekmil - All Rights Reserved
import React, { useEffect, Suspense, lazy, useMemo } from 'react';

// Integrity variables

import { AppProvider, useAppContext } from './context/AppContext';
import { Sidebar, Topbar, BottomNav } from './components/Navigation/Navigation';
import { SidebarToggleButton } from './components/SidebarToggleButton/SidebarToggleButton';
import { LoadingScreen } from './components/LoadingScreen/LoadingScreen';
import { FeedSkeleton } from './components/Feed/FeedSkeleton';
import { MatchesSkeleton } from './components/Matches/MatchesSkeleton';
import { GridSkeleton, ContentLoader } from './components/ui/UI';
const ClubDetailsOverlay = lazy(() => import('./components/ClubDetailsOverlay/ClubDetailsOverlay').then(m => ({ default: m.ClubDetailsOverlay })));
const SuperAdminPanel = lazy(() => import('./components/AdminPanels/SuperAdmin/SuperAdminPanel').then(m => ({ default: m.SuperAdminPanel })));
const BusinessAdminPanel = lazy(() => import('./components/AdminPanels/BusinessAdminPanel').then(m => ({ default: m.BusinessAdminPanel })));
const MediaPanel = lazy(() => import('./components/AdminPanels/MediaPanel').then(m => ({ default: m.MediaPanel })));
const ExpertPanel = lazy(() => import('./components/AdminPanels/ExpertPanel').then(m => ({ default: m.ExpertPanel })));
const Feedback = lazy(() => import('./components/Feedback/Feedback').then(m => ({ default: m.Feedback })));
const HelpCenter = lazy(() => import('./components/HelpCenter/HelpCenter').then(m => ({ default: m.HelpCenter })));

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

import { 
  loadReels, loadLive, loadMatches, loadCourts, loadClubs, loadTournaments,
  loadFanHubs, loadLeaderboard, loadPayment, loadAIScout, loadSettings,
  loadNotifications, loadUserProfile, loadNewPostOverlay, loadMatchDetails,
  loadCommentsSheet, loadShareSheet, loadGiftSheet, loadMessageWindow,
  loadCourtDetailsModal, loadInsufficientBalanceModal, loadPlatzAdminRefunds,
  loadPlatzAdminTransfer, loadPlatzAdminPayments, loadPlatzAdminExpenses,
  loadPlatzAdminAds, loadPlatzAdminReviews, loadStoryCreate, loadCreateMenu,
  loadLiveStreamOverlay, loadReelsCreationOverlay 
} from './services/loaders';

// Lazy loaded components
const Reels = lazy(loadReels);
const Live = lazy(loadLive);
const Matches = lazy(loadMatches);
const Courts = lazy(loadCourts);
const Clubs = lazy(loadClubs); // FIXED: Was loadTeams, changed to loadClubs to match the export
const SportsCenter = lazy(() => import('./components/SportsCenter/SportsCenterPage').then(m => ({ default: m.SportsCenterPage })));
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

// FIXED: Unified data resolution using context states instead of direct demo imports
import { useSwipe } from './hooks/useSwipe';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';
import { Toast } from './components/Toast/Toast';
import { PermissionPrompt } from './components/Permissions/PermissionPrompt';
import { LiveBroadcastNotification } from './components/Notifications/LiveBroadcastNotification';
import { ProHub } from './components/ProHub/ProHub';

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
    settings,
    users,
    courts,
    clubs,
    matches
  } = useAppContext();
  
  // Determine if the user has admin privileges
  const adminRoles = ['admin', 'owner', 'superadmin', 'facility_manager', 'event_manager', 'sponsor'];
  const isAdmin = currentUser && adminRoles.includes(currentUser.role);
  // Professional roles that get the Pro Hub
  const professionalRoles = [
    'Baş Antrenör', 'Yardımcı Antrenör', 'Gözlemci (Scout)', 'Hakem', 
    'Fizyoterapist', 'Spor Hekimi', 'Beslenme Uzmanı', 'Spor Psikoloğu',
    'Spiker (Spor Spikeri)', 'Spor Yayıncısı', 'Fotoğrafçı/Kameraman'
  ];
  const isProfessional = currentUser && professionalRoles.includes(currentUser.appRole || '');
  
  // Total tabs available depends on professional status and admin status
  const totalTabs = isAdmin ? (isProfessional ? 17 : 17) : (isProfessional ? 13 : 12); 

  /**
   * Resolve the user profile to display in the UserProfile.
   * If viewing own profile or settings, use currentUser.
   * Otherwise, find the user from context data.
   */
  const unifiedProfileData = useMemo(() => {
    const list = [
      ...users.map(u => ({ ...u, userType: u.appRole === 'SuperAdmin' ? 'admin' : (u.appRole === 'FacilityManager' ? 'facility' : 'user') })),
      ...clubs.map((c): any => ({
        id: c.id,
        name: c.name,
        username: c.id,
        avatar: c.logo,
        cover: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
        coverPosition: { x: 50, y: 50 },
        bio: c.bio || 'Resmi Kulüp Hesabı',
        location: 'Merkez Tesisler',
        followers: Array(c.members || 0).fill(''),
        following: [],
        isVerified: c.isVerified,
        appRole: 'ClubManager',
        userType: 'club',
        clubData: c
      }))
    ];
    return list;
  }, [users, clubs]);

  const profileUser = (activeProfileUserId || activeOverlay === 'settings') 
    ? (activeProfileUserId === currentUser?.id || (!activeProfileUserId && activeOverlay === 'settings') 
        ? currentUser 
        : unifiedProfileData.find(u => u.id === activeProfileUserId)) 
    : null;

  // Resolve active entities for modals
  const activeCourt = activeCourtId ? courts.find(c => c.id === activeCourtId) : null;
  const activeClub = activeClubId ? clubs.find(t => t.id === activeClubId) : null;
  const activeMatch = activeMatchId ? matches.find(m => m.id === activeMatchId) : null;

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
  const isSwipeDisabled = !isAuthenticated || (activeTab === 6 && courtViewMode === 'map');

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
    return <Suspense fallback={<LoadingScreen />}><SuperAdminPanel /></Suspense>;
  }

  if (currentUser.panelType === 'BusinessAdminPanel') {
    return <Suspense fallback={<LoadingScreen />}><BusinessAdminPanel /></Suspense>;
  }

  if (currentUser.panelType === 'MediaPanel') {
    return <Suspense fallback={<LoadingScreen />}><MediaPanel /></Suspense>;
  }

  if (currentUser.panelType === 'ExpertPanel') {
    return <Suspense fallback={<LoadingScreen />}><ExpertPanel /></Suspense>;
  }

  // 4. Main Application UI
  return (
    <MotionConfig reducedMotion={!settings.animations ? 'always' : 'user'}>
      <div className="app-main-container" style={{ '--accent-color': accentColor } as any}>
        <Sidebar />
        
        <main className={cn(
          "flex-1 relative h-screen w-full overflow-hidden transition-all duration-300",
          activeTab !== 2 && activeTab !== 3 ? "pb-20 md:pb-0" : "", // Adjust padding for BottomNav except on full-screen tabs
          isSidebarCollapsed ? "md:ml-20" : "md:ml-64"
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
              {/* Tab 4: SportsCenter */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <SportsCenter />
                  </Suspense>
                </div>
              </div>
              {/* Tab 5: Matches */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<MatchesSkeleton />}>
                    <Matches />
                  </Suspense>
                </div>
              </div>

              {/* Tab 6: Courts */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />}>
                    <Courts />
                  </Suspense>
                </div>
              </div>
              {/* Tab 7: Clubs */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />}>
                    <Clubs />
                  </Suspense>
                </div>
              </div>
              {/* Tab 8: FanHubs */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <FanHubs />
                  </Suspense>
                </div>
              </div>
              {/* Tab 9: Leaderboard */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Leaderboard />
                  </Suspense>
                </div>
              </div>
              {/* Tab 10: Payment */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="max-w-7xl mx-auto h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Payment />
                  </Suspense>
                </div>
              </div>
              {/* Tab 11: Tournaments */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <Tournaments />
                  </Suspense>
                </div>
              </div>

              {/* Tab 12: Pro Hub (Dynamic Role Dashboard) */}
              <div className="min-w-full h-full overflow-y-auto no-scrollbar">
                <div className="w-full h-full">
                  <Suspense fallback={<LoadingFallback />}>
                    <ProHub />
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
          <ClubDetailsOverlay />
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
          {activeMatch && (
            <Suspense fallback={null}>
              <MatchDetails 
                match={activeMatch} 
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
        <LiveBroadcastNotification />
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
  console.log("App rendering");
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
