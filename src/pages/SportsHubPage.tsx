import React, { Suspense, lazy, useMemo } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { FeedSkeleton } from '@/components/Feed/FeedSkeleton';
import { MatchesSkeleton } from '@/components/Matches/MatchesSkeleton';
import { GridSkeleton, ContentLoader } from '@/components/ui/UI';

// Lazy loaded page components
const Feed = lazy(() => import('@/components/Feed/Feed').then(m => ({ default: m.Feed })));
const Explore = lazy(() => import('@/components/Explore/Explore').then(m => ({ default: m.Explore })));
const Reels = lazy(() => import('@/components/Reels/Reels').then(m => ({ default: m.Reels })));
const Live = lazy(() => import('@/components/Live/Live').then(m => ({ default: m.Live })));
const Matches = lazy(() => import('@/components/Matches/Matches').then(m => ({ default: m.Matches })));
const Courts = lazy(() => import('@/components/Courts/Courts').then(m => ({ default: m.Courts })));
const Clubs = lazy(() => import('@/components/Clubs/Clubs').then(m => ({ default: m.Clubs })));
const SportsCenter = lazy(() => import('@/components/SportsCenter/SportsCenterPage').then(m => ({ default: m.SportsCenterPage })));
const AICoach = lazy(() => import('@/components/AICoach/AICoach').then(m => ({ default: m.AICoach })));
const Tournaments = lazy(() => import('@/components/Tournaments/Tournaments').then(m => ({ default: m.Tournaments })));
const FanHubs = lazy(() => import('@/components/Clubs/FanHubs').then(m => ({ default: m.FanHubs })));
const Leaderboard = lazy(() => import('@/components/Leaderboard/Leaderboard').then(m => ({ default: m.Leaderboard })));
const Payment = lazy(() => import('@/components/Payment/Payment').then(m => ({ default: m.Payment })));
const ProHub = lazy(() => import('@/components/ProHub/ProHub').then(m => ({ default: m.ProHub })));
const TeammatesPage = lazy(() => import('@/components/TeammateFinder/TeammatesPage').then(m => ({ default: m.TeammatesPage })));

// Admin Panels
const PlatzAdminRefunds = lazy(() => import('@/components/PlatzAdmin/PlatzAdminRefunds').then(m => ({ default: m.PlatzAdminRefunds })));
const PlatzAdminTransfer = lazy(() => import('@/components/PlatzAdmin/PlatzAdminTransfer').then(m => ({ default: m.PlatzAdminTransfer })));
const PlatzAdminExpenses = lazy(() => import('@/components/PlatzAdmin/PlatzAdminExpenses').then(m => ({ default: m.PlatzAdminExpenses })));
const PlatzAdminAds = lazy(() => import('@/components/PlatzAdmin/PlatzAdminAds').then(m => ({ default: m.PlatzAdminAds })));
const PlatzAdminReviews = lazy(() => import('@/components/PlatzAdmin/PlatzAdminReviews').then(m => ({ default: m.PlatzAdminReviews })));

const LoadingFallback = () => (
  <div className="h-full w-full flex items-center justify-center">
    <ContentLoader type="spinner" />
  </div>
);

/**
 * SportsHubPage: Uygulamanın ana içerik hub'ı.
 * Sekmeler arası geçişi ve ana içerik akışını yönetir.
 */
export const SportsHubPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { activeTab } = useUIStore();
  
  const isAdmin = currentUser && ['admin', 'owner', 'superadmin', 'facility_manager'].includes(currentUser.role);

  const tabs = useMemo(() => {
    const baseTabs = [
      'feed', 'explore', 'reels', 'live', 'sports-center', 'ai-coach',
      'matches', 'courts', 'clubs', 'fan-hubs', 'leaderboard', 
      'payment', 'tournaments', 'pro-hub', 'teammates'
    ];
    if (isAdmin) {
      return [...baseTabs, 'refunds', 'transfer', 'expenses', 'ads', 'reviews'];
    }
    return baseTabs;
  }, [isAdmin]);

  const activeIndex = tabs.indexOf(activeTab);

  return (
    <div className="h-full w-full overflow-hidden">
      <motion.div 
        className="flex h-full"
        animate={{ x: `-${activeIndex * 100}%` }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Tab 0: Feed */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<FeedSkeleton />}><Feed /></Suspense>
        </div>

        {/* Tab 1: Explore */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<GridSkeleton columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />}><Explore /></Suspense>
        </div>

        {/* Tab 2: Reels */}
        <div className="min-w-full h-full overflow-hidden">
          <Suspense fallback={<LoadingFallback />}><Reels /></Suspense>
        </div>

        {/* Tab 3: Live */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><Live /></Suspense>
        </div>

        {/* Tab 4: SportsCenter */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><SportsCenter /></Suspense>
        </div>

        {/* Tab X: AI Coach */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><AICoach /></Suspense>
        </div>

        {/* Tab 5: Matches */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<MatchesSkeleton />}><Matches /></Suspense>
        </div>

        {/* Tab 6: Courts */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />}><Courts /></Suspense>
        </div>

        {/* Tab 7: Clubs */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<GridSkeleton columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />}><Clubs /></Suspense>
        </div>

        {/* Tab 8: Fan Hubs */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><FanHubs /></Suspense>
        </div>

        {/* Tab 9: Leaderboard */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><Leaderboard /></Suspense>
        </div>

        {/* Tab 10: Payment */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><Payment /></Suspense>
        </div>

        {/* Tab 11: Tournaments */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><Tournaments /></Suspense>
        </div>

        {/* Tab 12: Pro Hub */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><ProHub /></Suspense>
        </div>

        {/* Tab 13: Teammates */}
        <div className="min-w-full h-full overflow-y-auto no-scrollbar">
          <Suspense fallback={<LoadingFallback />}><TeammatesPage /></Suspense>
        </div>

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
  );
};
