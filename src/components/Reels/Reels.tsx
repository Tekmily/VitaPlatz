/**
 * PURPOSE:
 * Kısa video içeriklerinin (Reels/TikTok benzeri) dikey olarak kaydırılarak izlendiği bileşen.
 * 
 * WHY:
 * Kullanıcıların platformdaki video içeriklerini tam ekran ve kesintisiz bir deneyimle
 * tüketmesini sağlamak için kullanılır.
 * 
 * HOW:
 * - `posts` verisinden `type === 'reel'` olanları filtreler.
 * - CSS Scroll Snap (`snap-y snap-mandatory`) kullanarak videolar arasında pürüzsüz geçiş sağlar.
 * - Her bir video için `ReelsPlayer` bileşenini kullanır.
 * - Sağ tarafta etkileşim butonları (beğen, yorum, paylaş), alt tarafta ise kullanıcı ve içerik bilgileri yer alır.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Reels" sekmesine tıklandığında açılır.
 */
import React, { useRef, useState, useEffect } from 'react';
// @ts-ignore
import { List } from 'react-window';
// @ts-ignore
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { motion, useMotionValue, useTransform, useMotionTemplate, useSpring } from 'motion/react';
import { 
  Flame, 
  MessageCircle, 
  Share2, 
  Music, 
  UserPlus, 
  Heart,
  MoreVertical,
  Zap,
  Activity,
  Plus,
  ChevronLeft,
  Gift,
  Star
} from 'lucide-react';
import { ReelsPlayer } from '../MediaPlayer/ReelsPlayer';
import { Avatar, Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { cn, formatNumber } from '@/lib/utils';
import { User } from '@/types';
import { SPORT_ROLES } from '@/constants/roles';

/**
 * PURPOSE:
 * Reels (Kısa Video) akış bileşeni.
 * Scroll animasyonları state update yerine 'useMotionValue' kullanılarak performanslı hale getirilmiştir.
 */
export const Reels: React.FC = () => {
  const { showToast, currentUser, posts, likePost, updatePresence, users } = useAppContext();
  const { setActiveSheet, setActivePostId, startReelId, setStartReelId, setActiveOverlay, setActiveTab, openProfile } = useUIStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [page, setPage] = useState(1);
  const listRef = useRef<any>(null);
  
  // Yüksek performanslı animasyon hesaplamaları için MotionValue
  const scrollY = useMotionValue(0);
  const springScrollY = useSpring(scrollY, { stiffness: 300, damping: 30 });

  React.useEffect(() => {
    updatePresence('watching-reels');
    return () => {
      updatePresence('online');
    };
  }, [updatePresence]);
  
  const reels = React.useMemo(() => {
    if (!posts) return [];
    const filteredAndSorted = posts
      .filter(p => p.type === 'reel')
      .sort((a, b) => {
        const parseTime = (ts: string) => {
          if (!ts || ts === 'Now' || ts === 'Şimdi') return 0;
          const match = ts.match(/(\d+)\s*(h|d|w|m|y)/);
          if (!match) return 999999;
          const val = parseInt(match[1]);
          const unit = match[2];
          if (unit === 'h') return val;
          if (unit === 'd') return val * 24;
          if (unit === 'w') return val * 24 * 7;
          if (unit === 'm') return val * 24 * 30;
          if (unit === 'y') return val * 24 * 365;
          return val;
        };
        return parseTime(a.timestamp) - parseTime(b.timestamp);
      });

    if (startReelId) {
      const targetIndex = filteredAndSorted.findIndex(r => r.id === startReelId);
      if (targetIndex > -1) {
        const targetReel = filteredAndSorted.splice(targetIndex, 1)[0];
        filteredAndSorted.unshift(targetReel);
      }
    }
    
    return filteredAndSorted;
  }, [posts, startReelId]);

  const [reelsTab, setReelsTab] = useState<'foryou' | 'following'>('foryou');

  // Filter based on tab
  const reelsToShow = React.useMemo(() => {
    let filtered = reels;
    if (reelsTab === 'following') {
       // Assuming reel has an 'authorId' and app has 'following' list
       // For now, simple mock filter
       filtered = reels.filter(r => Math.random() > 0.5); 
    }
    return filtered.slice(0, page * 10);
  }, [reels, page, reelsTab]);

  React.useEffect(() => {
    return () => {
      setStartReelId(null);
    };
  }, [setStartReelId]);

  // Virtual Row Renderer components
  const ReelRow = ({ index, reel, style, activeIndex, currentUser, users, likePost, setActiveSheet, setActivePostId, setActiveOverlay, showToast, scrollY, height, openProfile }: any) => {
    const itemPosition = index * height;

    // Perspective animations
    const scale = useTransform(
      scrollY,
      [itemPosition - height * 1.5, itemPosition, itemPosition + height * 1.5],
      [0.85, 1, 0.85]
    );

    const opacity = useTransform(
      scrollY,
      [itemPosition - height * 0.8, itemPosition, itemPosition + height * 0.8],
      [0, 1, 0]
    );

    const interactionOpacity = useTransform(
      scrollY,
      [itemPosition - height * 0.3, itemPosition, itemPosition + height * 0.3],
      [0, 1, 0]
    );

    const blurTransform = useTransform(
      scrollY,
      [itemPosition - height, itemPosition, itemPosition + height],
      [8, 0, 8]
    );
    const filter = useMotionTemplate`blur(${blurTransform}px)`;

    const user = (users?.find((u: any) => u.id === reel?.authorId) || users?.[0] || { id: 'unknown', name: 'User', avatar: '', username: 'user', isVerified: false }) as User;
    const isLiked = reel?.likedBy?.includes(currentUser?.id);
    const [isFollowed, setIsFollowed] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    if (!reel) return null;

    // Helper to extract hashtags
    const hashtags = (reel.content || '').match(/#\w+/g) || [];
    const description = (reel.content || '').replace(/#\w+/g, '').trim();

    return (
      <motion.div 
        style={{ 
          ...style, 
          scale, 
          opacity, 
          filter,
          willChange: 'transform, opacity, filter',
          zIndex: index === activeIndex ? 60 : 10
        }}
        className="relative w-full h-full snap-start origin-center overflow-hidden bg-black"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/40 z-20 pointer-events-none" />
        
        {/* Video Background */}
        {reel.media ? (
          <ReelsPlayer 
            url={reel.media || ''} 
            autoPlay={index === activeIndex}
            preload={Math.abs(index - activeIndex) <= 1}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-black text-white/20">
             <div className="flex flex-col items-center">
                <Music size={48} className="mb-2" />
                <p className="text-xs">Medya yükleniyor...</p>
             </div>
          </div>
        )}

        {/* Interaction Layer */}
        <motion.div 
          style={{ opacity: interactionOpacity }}
          className="absolute inset-0 z-[100] select-none pointer-events-none"
        >
          {/* Right Sidebar */}
          <div className="absolute right-3 bottom-32 flex flex-col gap-5 pointer-events-auto z-[150]">
            {/* User Profile + Follow */}
            <div className="flex flex-col items-center mb-2">
              <div 
                className="relative cursor-pointer ring-2 ring-white/50 rounded-full transition-transform active:scale-95 group"
                onClick={(e) => { e.stopPropagation(); openProfile(user.id); }}
              >
                <Avatar 
                  src={user.avatar} 
                  size="md" 
                  className="border border-black group-hover:border-lime-primary transition-colors" 
                  sportEmoji={user.branch ? (SPORT_ROLES[user.branch]?.[0]?.emoji || '🏅') : undefined}
                />
                {!isFollowed && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFollowed(true);
                      showToast(`${user.username} takip edildi!`);
                    }}
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-6 bg-lime-primary rounded-full flex items-center justify-center text-black shadow-xl ring-2 ring-black"
                  >
                    <Plus size={16} strokeWidth={3} />
                  </button>
                )}
              </div>
            </div>

            {/* Interactions */}
            <div className="flex flex-col items-center gap-4">
              {/* Like */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); likePost(reel.id); }}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all bg-black/40 backdrop-blur-md border border-white/20 active:scale-90",
                    isLiked ? "text-red-500 border-red-500/50" : "text-white hover:bg-white/20 hover:border-white/40"
                  )}
                >
                  <Heart size={28} fill={isLiked ? "currentColor" : "none"} />
                </button>
                <span className="text-[11px] font-bold text-white uppercase drop-shadow-md">{formatNumber(reel.likes)}</span>
              </div>
              
              {/* Comments */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('comments'); }}
                  className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/40 active:scale-90"
                >
                  <MessageCircle size={28} />
                </button>
                <span className="text-[11px] font-bold text-white uppercase drop-shadow-md">{formatNumber(reel.comments)}</span>
              </div>

              {/* Share */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('share'); }}
                  className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/40 active:scale-90"
                >
                  <Share2 size={28} />
                </button>
                <span className="text-[11px] font-bold text-white uppercase drop-shadow-md">Paylaş</span>
              </div>
            </div>
          </div>

          {/* Bottom Left Content */}
          <div className="absolute bottom-6 left-4 right-20 space-y-3 pointer-events-auto">
            {/* Description + Hashtags */}
            <div className="bg-black/20 backdrop-blur-md p-3 rounded-xl border border-white/10">
              <p className="text-white text-sm leading-relaxed font-medium">
                <span className="font-bold mr-2">@{user.username}</span>
                {isExpanded ? description : `${description.slice(0, 60)}${description.length > 60 ? '...' : ''}`}
                {description.length > 60 && (
                  <button onClick={() => setIsExpanded(!isExpanded)} className="text-white/70 text-xs ml-1 font-bold">
                    {isExpanded ? 'daha az' : 'daha fazlası'}
                  </button>
                )}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {hashtags.map(t => <span key={t} className="text-lime-primary text-xs font-bold">{t}</span>)}
              </div>
            </div>
            
            {/* Music */}
            <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md p-2 rounded-full border border-white/10 w-fit max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-lime-primary to-blue-500 animate-spin-slow flex items-center justify-center shrink-0">
                 <Music size={14} className="text-white" />
              </div>
              <p className="text-white text-xs font-bold truncate">Orijinal Ses - {user.username}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  const Row = ({ index, style }: any) => {
    const reel = reelsToShow[index];
    console.log('Rendering Reel Row:', index, style, reel);
    const height = typeof style.height === 'number' && style.height > 0 ? style.height : 800;
    
    return (
      <ReelRow 
        index={index}
        reel={reel}
        style={style}
        activeIndex={activeIndex}
        currentUser={currentUser}
        users={users}
        likePost={likePost}
        setActiveSheet={setActiveSheet}
        setActivePostId={setActivePostId}
        setActiveOverlay={setActiveOverlay}
        showToast={showToast}
        scrollY={springScrollY}
        height={height}
      />
    );
  };

  return (
    <div 
      className="h-full w-full bg-black overflow-y-scroll snap-y snap-mandatory no-scrollbar relative"
      onScroll={(e) => {
        const container = e.currentTarget;
        const index = Math.round(container.scrollTop / container.clientHeight);
        setActiveIndex(index);
        scrollY.set(container.scrollTop);
        if (index >= reelsToShow.length - 2 && reelsToShow.length < reels.length) {
          setPage(p => p + 1);
        }
      }}
    >
      {/* Back to Home Button */}
      <div className="absolute top-6 left-6 z-[100]">
        <Button 
          onClick={() => setActiveTab('feed')}
          className="bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 transition-all rounded-full p-2 shadow-2xl"
        >
          <ChevronLeft size={24} />
        </Button>
      </div>

      {/* Tabs and Right Actions */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-4 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
        <button 
          onClick={() => setReelsTab('following')}
          className={cn("text-sm font-bold transition-colors", reelsTab === 'following' ? "text-white" : "text-white/50")}
        >
          Takip Edilenler
        </button>
        <div className="w-px bg-white/20 h-4" />
        <button 
          onClick={() => setReelsTab('foryou')}
          className={cn("text-sm font-bold transition-colors", reelsTab === 'foryou' ? "text-white" : "text-white/50")}
        >
          Sizin İçin
        </button>
        <div className="w-px bg-white/20 h-4" />
        <button className="text-white/50 hover:text-white">
            <Zap size={18} />
        </button>
      </div>
      
      <div className="absolute top-6 right-6 z-[100] flex gap-2">
         <Button className="rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white p-2">
             <Plus size={20} />
         </Button>
      </div>
      
      {reelsToShow.map((reel, index) => (
        <div key={reel.id} className="h-full w-full snap-start relative">
            <ReelRow 
              index={index}
              reel={reel}
              activeIndex={activeIndex}
              currentUser={currentUser}
              users={users}
              likePost={likePost}
              setActiveSheet={setActiveSheet}
              setActivePostId={setActivePostId}
              setActiveOverlay={setActiveOverlay}
              showToast={showToast}
              scrollY={springScrollY}
              height={typeof window !== 'undefined' ? window.innerHeight : 800}
              openProfile={openProfile}
            />
        </div>
      ))}
    </div>
  );
};
