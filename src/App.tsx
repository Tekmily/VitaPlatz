import React, { useEffect } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { Sidebar, Topbar, BottomNav } from './components/Navigation';
import { Feed } from './components/feed/Feed';
import { Explore } from './components/Explore';
import { Reels } from './components/Reels';
import { Live } from './components/Live';
import { Matches } from './components/Matches';
import { Courts } from './components/Courts';
import { Teams } from './components/Teams';
import { Leaderboard } from './components/Leaderboard';
import { Payment } from './components/Payment';
import { Auth } from './components/Auth';
import { AIScout } from './components/AIScout';
import { Settings } from './components/Settings';
import { Notifications } from './components/Notifications';
import { UserProfile } from './components/UserProfile';
import { NewPostOverlay } from './components/NewPostOverlay';
import { DEMO_USERS, DEMO_COURTS, DEMO_TEAMS } from './types';
import { CommentsSheet } from './components/CommentsSheet';
import { ShareSheet } from './components/ShareSheet';
import { GiftSheet } from './components/GiftSheet';
import { Toast } from './components/Toast';
import { MessageWindow } from './components/MessageWindow';
import { CourtDetailsModal } from './components/CourtDetailsModal';
import { TeamProfile } from './components/TeamProfile';
import { InsufficientBalanceModal } from './components/InsufficientBalanceModal';
import { AdminRefunds } from './components/admin/AdminRefunds';
import { AdminTransfer } from './components/admin/AdminTransfer';
import { AdminPayments } from './components/admin/AdminPayments';
import { AdminExpenses } from './components/admin/AdminExpenses';
import { AdminAds } from './components/admin/AdminAds';
import { AdminReviews } from './components/admin/AdminReviews';
import { StoryCreate } from './components/StoryCreate';
import { useSwipe } from './hooks/useSwipe';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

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
    activeTeamId,
    setActiveTeamId,
    activePostId,
    setActivePostId,
    activeProfileUserId, 
    setActiveProfileUserId 
  } = useAppContext();
  
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'owner';
  const totalTabs = isAdmin ? 14 : 9;

  const profileUser = (activeProfileUserId || activeOverlay === 'settings') 
    ? DEMO_USERS.find(u => u.id === (activeProfileUserId || currentUser.id)) 
    : null;

  const activeCourt = activeCourtId ? DEMO_COURTS.find(c => c.id === activeCourtId) : null;
  const activeTeam = activeTeamId ? DEMO_TEAMS.find(t => t.id === activeTeamId) : null;

  // Close overlays/sheets on tab change
  useEffect(() => {
    setActiveOverlay('none');
    setActiveSheet('none');
    setActiveProfileUserId(null);
    setActiveCourtId(null);
    setActiveTeamId(null);
    setActivePostId(null);
  }, [activeTab, setActiveOverlay, setActiveSheet, setActiveProfileUserId, setActiveCourtId, setActiveTeamId, setActivePostId]);

  useSwipe({
    onSwipeLeft: () => {
      if (activeTab < totalTabs - 1) setActiveTab(activeTab + 1);
    },
    onSwipeRight: () => {
      if (activeTab > 0) setActiveTab(activeTab - 1);
    },
    threshold: 50,
    velocityThreshold: 0.3
  });

  if (!isAuthenticated) {
    return <Auth />;
  }

  return (
    <div className="flex min-h-screen bg-bg-primary text-text-primary selection:bg-lime-primary selection:text-black overflow-hidden w-full">
      <Sidebar />
      
      <main className="flex-1 md:ml-64 pb-20 md:pb-0 relative h-screen w-full overflow-hidden">
        {/* Topbar is hidden for Reels and Live to give full screen feel */}
        {activeTab !== 2 && activeTab !== 3 && <Topbar />}
        
        <div className={cn("h-full w-full", activeTab !== 2 && activeTab !== 3 ? 'pt-24' : '')}>
          <motion.div 
            className="flex h-full w-full"
            animate={{ x: `-${activeTab * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Feed /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Explore /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Reels /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Live /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Matches /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Courts /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Teams /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Leaderboard /></div>
            <div className="min-w-full h-full overflow-y-auto no-scrollbar"><Payment /></div>
            {isAdmin && (
              <>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><AdminRefunds /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><AdminTransfer /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><AdminExpenses /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><AdminAds /></div>
                <div className="min-w-full h-full overflow-y-auto no-scrollbar"><AdminReviews /></div>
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
        {activeCourt && (
          <CourtDetailsModal 
            court={activeCourt} 
            onClose={() => setActiveCourtId(null)} 
          />
        )}
        {activeTeam && (
          <TeamProfile 
            team={activeTeam} 
            onClose={() => setActiveTeamId(null)} 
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
