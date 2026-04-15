import React, { useEffect, Suspense, lazy } from 'react';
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

// ... (importlar aynı kalacak)

// Sadece ana ekran için kritik olanları bırak, diğerlerini dinamik yükle
const Feed = lazy(() => import('./components/Feed/Feed').then(m => ({ default: m.Feed })));
const Explore = lazy(() => import('./components/Explore/Explore').then(m => ({ default: m.Explore })));
const Auth = lazy(() => import('./components/Auth/Auth').then(m => ({ default: m.Auth })));

// Diğerlerini ihtiyaç anında yüklemek için fonksiyonlar
export const loadReels = () => import('./components/Reels/Reels').then(m => ({ default: m.Reels }));
export const loadLive = () => import('./components/Live/Live').then(m => ({ default: m.Live }));
export const loadMatches = () => import('./components/Matches/Matches').then(m => ({ default: m.Matches }));
export const loadCourts = () => import('./components/Courts/Courts').then(m => ({ default: m.Courts }));
export const loadTeams = () => import('./components/Teams/Teams').then(m => ({ default: m.Teams }));
export const loadFanHubs = () => import('./components/Teams/FanHubs').then(m => ({ default: m.FanHubs }));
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
export const loadTeamProfile = () => import('./components/TeamProfile/TeamProfile').then(m => ({ default: m.TeamProfile }));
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

const Reels = lazy(loadReels);
const Live = lazy(loadLive);
const Matches = lazy(loadMatches);
const Courts = lazy(loadCourts);
const Teams = lazy(loadTeams);
const FanHubs = lazy(loadFanHubs);
const Leaderboard = lazy(loadLeaderboard);
const Payment = lazy(loadPayment);
const AIScout = lazy(loadAIScout);
const Settings = lazy(loadSettings);
const Notifications = lazy(loadNotifications);
const UserProfile = lazy(loadUserProfile);
const NewPostOverlay = lazy(loadNewPostOverlay);
const MatchDetails = lazy(loadMatchDetails);
const CommentsSheet = lazy(loadCommentsSheet);
const ShareSheet = lazy(loadShareSheet);
const GiftSheet = lazy(loadGiftSheet);
const MessageWindow = lazy(loadMessageWindow);
const CourtDetailsModal = lazy(loadCourtDetailsModal);
const TeamProfile = lazy(loadTeamProfile);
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

import { DEMO_USERS, DEMO_COURTS, DEMO_TEAMS, DEMO_MATCHS } from './types';
import { useSwipe } from './hooks/useSwipe';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';
import { SuperAdminPanel } from './components/AdminPanels/SuperAdmin/SuperAdminPanel';
import { BusinessAdminPanel } from './components/AdminPanels/BusinessAdminPanel';
import { MediaPanel } from './components/AdminPanels/MediaPanel';
import { Toast } from './components/Toast/Toast';
import { PermissionPrompt } from './components/Permissions/PermissionPrompt';

const LoadingFallback = () => <div className="h-full w-full flex items-center justify-center text-text-primary/20 font-black uppercase tracking-widest">Yükleniyor...</div>;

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
    activeTeamId,
    setActiveTeamId,
    activePostId,
    setActivePostId,
    activeMatchId,
    setActiveMatchId,
    activeProfileUserId, 
    setActiveProfileUserId,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    showToast,
    courtViewMode,
    accentColor,
    isAppLoading
  } = useAppContext();
  
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'owner';
  const totalTabs = isAdmin ? 14 : 10; 

  const profileUser = (activeProfileUserId || activeOverlay === 'settings') 
    ? (activeProfileUserId === currentUser.id || (!activeProfileUserId && activeOverlay === 'settings') 
        ? currentUser 
        : DEMO_USERS.find(u => u.id === activeProfileUserId)) 
    : null;

  const activeCourt = activeCourtId ? DEMO_COURTS.find(c => c.id === activeCourtId) : null;
  const activeTeam = activeTeamId ? DEMO_TEAMS.find(t => t.id === activeTeamId) : null;

  // Protect admin overlays
  useEffect(() => {
    if (!isAuthenticated) return;
    const adminOverlays = ['admin-refunds', 'admin-transfer', 'admin-expenses', 'admin-ads', 'admin-reviews'];
    if (adminOverlays.includes(activeOverlay) && !isAdmin) {
      setActiveOverlay('none');
      showToast('Bu alana erişim yetkiniz yok.');
    }
  }, [activeOverlay, isAdmin, setActiveOverlay, showToast, isAuthenticated]);

  // Close overlays/sheets on tab change
  useEffect(() => {
    if (!isAuthenticated) return;
    setActiveOverlay('none');
    setActiveSheet('none');
    setActiveProfileUserId(null);
    setActiveCourtId(null);
    setActiveTeamId(null);
    setActivePostId(null);
    setActiveMatchId(null);
  }, [activeTab, setActiveOverlay, setActiveSheet, setActiveProfileUserId, setActiveCourtId, setActiveTeamId, setActivePostId, setActiveMatchId, isAuthenticated]);

  // Disable swipe when in map mode (tab 5)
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

  if (isAppLoading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Auth />;
  }

  if (currentUser.panelType === 'SuperAdminPanel') {
    return <SuperAdminPanel />;
  }

  if (currentUser.panelType === 'BusinessAdminPanel') {
    return <BusinessAdminPanel />;
  }

  if (currentUser.panelType === 'MediaPanel') {
    return <MediaPanel />;
  }

  return (
    <div className="app-main-container" style={{ '--accent-color': accentColor } as any}>
      <Sidebar />
      
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        className="hidden md:flex fixed top-1/2 -translate-y-1/2 z-50 w-8 h-16 backdrop-blur-xl bg-white/10 border border-white/20 text-white items-center justify-center shadow-2xl hover:bg-white/20 transition-all duration-300"
        style={{ 
          left: isSidebarCollapsed ? '0' : '256px',
          clipPath: 'polygon(0% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 0% 100%)'
        }}
      >
        {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <main className={cn(
        "flex-1 relative h-screen w-full overflow-hidden transition-all duration-300",
        activeTab !== 2 && activeTab !== 3 ? "pb-20 md:pb-0" : "",
        isSidebarCollapsed ? "md:ml-0" : "md:ml-64"
      )}>
        {/* Topbar is hidden for Reels and Live to give full screen feel */}
        {activeTab !== 2 && activeTab !== 3 && <Topbar />}
        
        <div className={cn("h-full w-full", activeTab !== 2 && activeTab !== 3 ? 'pt-24' : '')}>
          <motion.div 
            className="flex h-full w-full"
            animate={{ x: `-${activeTab * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<FeedSkeleton />}>
                  <Feed />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<GridSkeleton columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />}>
                  <Explore />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<LoadingFallback />}>
                  <Reels />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<LoadingFallback />}>
                  <Live />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<MatchesSkeleton />}>
                  <Matches />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />}>
                  <Courts />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />}>
                  <Teams />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<LoadingFallback />}>
                  <FanHubs />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="w-full h-full">
                <Suspense fallback={<LoadingFallback />}>
                  <Leaderboard />
                </Suspense>
              </div>
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <div className="max-w-7xl mx-auto h-full">
                <Suspense fallback={<LoadingFallback />}>
                  <Payment />
                </Suspense>
              </div>
            </div>
            {isAdmin && (
              <>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminRefunds /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminTransfer /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminExpenses /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminAds /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminReviews /></div>
              </>
            )}
          </motion.div>
        </div>
      </main>

      <BottomNav />

      {/* Overlays */}
      <AnimatePresence>
        {activeOverlay === 'ai-scout' && <AIScout />}
        {activeOverlay === 'notifs' && <Notifications />}
        {activeOverlay === 'newpost' && <NewPostOverlay />}
        {activeOverlay === 'story-create' && <StoryCreate />}
        {activeOverlay === 'create-menu' && <CreateMenu />}
        {activeOverlay === 'live-stream' && <LiveStreamOverlay />}
        {activeOverlay === 'reels-create' && <ReelsCreationOverlay />}
        {activeOverlay === 'admin-refunds' && isAdmin && <PlatzAdminRefunds />}
        {activeOverlay === 'admin-transfer' && isAdmin && <PlatzAdminTransfer />}
        {activeOverlay === 'admin-expenses' && isAdmin && <PlatzAdminExpenses />}
        {activeOverlay === 'admin-ads' && isAdmin && <PlatzAdminAds />}
        {activeOverlay === 'admin-reviews' && isAdmin && <PlatzAdminReviews />}
        {activeOverlay === 'feedback' && <Feedback />}
        {activeOverlay === 'help-center' && <HelpCenter />}
        {profileUser && (
          <UserProfile 
            user={profileUser} 
            onClose={() => {
              setActiveProfileUserId(null);
              setActiveOverlay('none');
            }}
            initialTab={activeOverlay === 'settings' ? 'settings' : 'posts'}
          />
        )}
        {activeTeam && (
          <TeamProfile 
            team={activeTeam} 
            onClose={() => setActiveTeamId(null)} 
          />
        )}
        {activeMatchId && (
          <MatchDetails 
            match={DEMO_MATCHS.find(m => m.id === activeMatchId) || DEMO_MATCHS[0]} 
            onClose={() => setActiveMatchId(null)} 
          />
        )}
        {activeCourt && (
          <CourtDetailsModal 
            court={activeCourt} 
            initialMode={courtModalMode}
            onClose={() => setActiveCourtId(null)} 
          />
        )}
      </AnimatePresence>

      {/* Global Sheets */}
      <AnimatePresence>
        {activeSheet === 'comments' && <CommentsSheet />}
        {activeSheet === 'share' && <ShareSheet />}
        {activeSheet === 'gift' && <GiftSheet />}
      </AnimatePresence>

      <Toast />
      <MessageWindow />
      <InsufficientBalanceModal />
      <PermissionPrompt />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
