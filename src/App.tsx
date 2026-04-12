import React, { useEffect } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { Sidebar, Topbar, BottomNav } from './components/Navigation/Navigation';
import { SidebarToggleButton } from './components/SidebarToggleButton/SidebarToggleButton';
import { Feed } from './components/Feed/Feed';
import { Explore } from './components/Explore/Explore';
import { Reels } from './components/Reels/Reels';
import { Live } from './components/Live/Live';
import { Matches } from './components/Matches/Matches';
import { Courts } from './components/Courts/Courts';
import { Teams } from './components/Teams/Teams';
import { FanHubs } from './components/Teams/FanHubs';
import { Leaderboard } from './components/Leaderboard/Leaderboard';
import { Payment } from './components/Payment/Payment';
import { Auth } from './components/Auth/Auth';
import { AIScout } from './components/AIScout/AIScout';
import { Settings } from './components/Settings/Settings';
import { Notifications } from './components/Notifications/Notifications';
import { UserProfile } from './components/UserProfile/UserProfile';
import { NewPostOverlay } from './components/NewPostOverlay/NewPostOverlay';
import { MatchDetails } from './components/MatchDetails/MatchDetails';
import { DEMO_USERS, DEMO_COURTS, DEMO_TEAMS, DEMO_MATCHS } from './types';
import { CommentsSheet } from './components/CommentsSheet/CommentsSheet';
import { ShareSheet } from './components/ShareSheet/ShareSheet';
import { GiftSheet } from './components/GiftSheet/GiftSheet';
import { Toast } from './components/Toast/Toast';
import { MessageWindow } from './components/MessageWindow/MessageWindow';
import { CourtDetailsModal } from './components/CourtDetailsModal/CourtDetailsModal';
import { TeamProfile } from './components/TeamProfile/TeamProfile';
import { InsufficientBalanceModal } from './components/InsufficientBalanceModal/InsufficientBalanceModal';
import { PlatzAdminRefunds } from './components/PlatzAdmin/PlatzAdminRefunds';
import { PlatzAdminTransfer } from './components/PlatzAdmin/PlatzAdminTransfer';
import { PlatzAdminPayments } from './components/PlatzAdmin/PlatzAdminPayments';
import { PlatzAdminExpenses } from './components/PlatzAdmin/PlatzAdminExpenses';
import { PlatzAdminAds } from './components/PlatzAdmin/PlatzAdminAds';
import { PlatzAdminReviews } from './components/PlatzAdmin/PlatzAdminReviews';
import { StoryCreate } from './components/StoryCreate/StoryCreate';
import { CreateMenu } from './components/CreateMenu/CreateMenu';
import { LiveStreamOverlay } from './components/LiveStreamOverlay/LiveStreamOverlay';
import { ReelsCreationOverlay } from './components/ReelsCreationOverlay/ReelsCreationOverlay';
import { useSwipe } from './hooks/useSwipe';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';

import { SuperAdminPanel } from './components/AdminPanels/SuperAdmin/SuperAdminPanel';
import { BusinessAdminPanel } from './components/AdminPanels/BusinessAdminPanel';
import { MediaPanel } from './components/AdminPanels/MediaPanel';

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
    courtViewMode
  } = useAppContext();
  
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'owner';
  const totalTabs = 16; // Updated tabs for FanHubs, Admin modules, and Reels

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
    <div className="app-main-container">
      <Sidebar />
      
      <main className={cn(
        "flex-1 pb-20 md:pb-0 relative h-screen w-full overflow-hidden transition-all duration-300",
        isSidebarCollapsed ? "md:ml-0" : "md:ml-64"
      )}>
        {/* Topbar is hidden for Reels and Live to give full screen feel */}
        {activeTab !== 15 && activeTab !== 3 && <Topbar />}
        
        <div className={cn("h-full w-full", activeTab !== 15 && activeTab !== 3 ? 'pt-20' : '')}>
          <motion.div 
            className="flex h-full w-full"
            animate={{ x: `-${activeTab * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <Feed />
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar">
              <Explore />
            </div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><div className="flex items-center justify-center h-full text-text-primary/20 font-black uppercase tracking-widest">Boş Slot</div></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Live /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Matches /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Courts /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Teams /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><FanHubs /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Leaderboard /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Payment /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminRefunds /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminTransfer /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminExpenses /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminAds /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><PlatzAdminReviews /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Reels /></div>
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
