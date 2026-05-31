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
  UserCheck,
  Heart,
  MoreVertical,
  Zap,
  Activity,
  Plus,
  ChevronLeft,
  ArrowLeft,
  Gift,
  Star
} from 'lucide-react';
import { ReelsPlayer } from '../MediaPlayer/ReelsPlayer';
import { Avatar, Button } from '../ui/UI';
import { useAppContext, useSettings } from '@/context/AppContext';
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
  const { t, accentColor } = useSettings();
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

  const [reelsTab, setReelsTab] = useState<'foryou' | 'following' | 'explore'>('foryou');

  // Filter based on tab
  const reelsToShow = React.useMemo(() => {
    let filtered = reels;
    if (reelsTab === 'following') {
       // Filter for following (mock)
       filtered = reels.filter(r => Math.random() > 0.4); 
    } else if (reelsTab === 'explore') {
       // Explore: Priority by timestamp and location (mocking location priority)
       filtered = [...reels].sort((a, b) => {
          // Priority 1: Newest first
          const timeA = new Date(a.timestamp || 0).getTime();
          const timeB = new Date(b.timestamp || 0).getTime();
          if (timeA !== timeB) return timeB - timeA;
          
          // Priority 2: Location priority
          if (a.eventDetails?.location && !b.eventDetails?.location) return -1;
          if (!a.eventDetails?.location && b.eventDetails?.location) return 1;
          return 0;
       });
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

    const user = (users?.find((u: any) => u.id === reel?.authorId) || users?.[0] || { id: 'unknown', name: 'User', avatar: '', username: 'user', isVerified: false, followers: [], following: [] }) as User;
    const isLiked = reel?.likedBy?.includes(currentUser?.id);
    const followsMe = currentUser?.followers?.includes(user.id);
    const [isFollowed, setIsFollowed] = useState(currentUser?.following?.includes(user.id));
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
            <div className="flex flex-col items-center mb-4">
              <div 
                className="relative cursor-pointer ring-2 ring-white/50 rounded-full transition-all duration-300 hover:ring-[#D4AF37] hover:scale-105 active:scale-95 group pb-2"
                onClick={(e) => { e.stopPropagation(); openProfile(user.id); }}
              >
                <Avatar 
                  src={user.avatar} 
                  size="md" 
                  className="border border-black group-hover:border-lime-primary transition-colors" 
                  sportEmoji={user.branch ? (SPORT_ROLES[user.branch]?.[0]?.emoji || '🏅') : undefined}
                />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFollowed(!isFollowed);
                    showToast(isFollowed ? `${user.username} takipten çıkarıldı.` : `${user.username} takip edildi! 🚀`);
                  }}
                  className={cn(
                    "absolute -bottom-2.5 left-1/2 -translate-x-1/2 shadow-2xl hover:scale-115 active:scale-90 transition-all rounded-full flex items-center justify-center p-1.5 border border-black/50 z-[160]",
                    isFollowed 
                      ? "bg-black/90 text-emerald-400 border-emerald-400/30 w-7 h-7" 
                      : "text-black w-7 h-7"
                  )}
                  style={!isFollowed ? { 
                    backgroundColor: accentColor, 
                    color: '#000000',
                    borderColor: accentColor,
                    boxShadow: `0 4px 12px ${accentColor}60`
                  } : {}}
                >
                  {isFollowed ? (
                    <UserCheck size={13} className="stroke-[3]" />
                  ) : (
                    <UserPlus size={13} className="stroke-[3]" />
                  )}
                </button>
              </div>
            </div>

            {/* Interactions */}
            <div className="flex flex-col items-center gap-4.5">
              {/* Like (Sporcu İkonu) */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); likePost(reel.id); }}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border active:scale-90 shadow-xl",
                    isLiked 
                      ? "bg-gradient-to-tr from-rose-600 to-pink-500 text-white border-rose-400/60 shadow-[0_0_20px_rgba(244,63,94,0.65)]" 
                      : "bg-black/60 backdrop-blur-md text-white border-white/10 hover:border-rose-500/50 hover:text-rose-400 hover:shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                  )}
                >
                  <Activity size={24} className={cn(isLiked && "scale-110 animate-bounce")} />
                </button>
                <span className="text-[10px] font-black tracking-widest text-white/90 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-0.5">{formatNumber(reel.likes)}</span>
              </div>
              
              {/* Comments */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('comments'); }}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-black/60 backdrop-blur-md text-white border border-white/10 hover:border-sky-400/50 hover:text-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.35)] active:scale-90 shadow-xl"
                >
                  <MessageCircle size={24} />
                </button>
                <span className="text-[10px] font-black tracking-widest text-white/90 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-0.5">{formatNumber(reel.comments)}</span>
              </div>

              {/* Gift */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); showToast(t('gift_feature_coming_soon') || 'Hediye gönderme özelliği yakında!'); }}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-black/60 backdrop-blur-md text-amber-400 border border-white/10 hover:border-amber-400/50 hover:bg-amber-400/10 hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] active:scale-90 shadow-xl"
                >
                  <Gift size={24} />
                </button>
                <span className="text-[10px] font-black tracking-widest text-white/90 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-0.5">{t('gift') || 'Hediye'}</span>
              </div>

              {/* Share */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('share'); }}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 bg-black/60 backdrop-blur-md text-emerald-400 border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:shadow-[0_0_15px_rgba(52,211,153,0.35)] active:scale-90 shadow-xl"
                >
                  <Share2 size={24} />
                </button>
                <span className="text-[10px] font-black tracking-widest text-white/90 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-0.5">{t('share') || 'Paylaş'}</span>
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
                    {isExpanded ? (t('less') || 'daha az') : (t('more') || 'daha fazlası')}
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
    <div className="h-full w-full bg-black relative overflow-hidden">
      {/* Persistent Header - Fixed to Viewport */}
      <div className="absolute top-0 left-0 right-0 z-[100] p-4 flex items-center justify-between pointer-events-none">
        {/* Back Button - Fixed Position */}
        <div className="pointer-events-auto flex items-center gap-2">
          <Button 
            onClick={() => setActiveTab('feed')}
            className="media-action-btn-sm p-0 border-transparent shadow-none"
          >
            <ArrowLeft size={24} strokeWidth={2.5} />
          </Button>
        </div>

        {/* Central Navigation Tabs */}
        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-2xl px-2 py-1.5 rounded-full border border-white/10 pointer-events-auto shadow-2xl">
          <button 
            onClick={() => setReelsTab('following')}
            className={cn(
              "px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all", 
              reelsTab === 'following' ? "bg-white text-black shadow-lg" : "text-white/60 hover:text-white"
            )}
          >
            {t('following') || 'Takip Edilenler'}
          </button>
          <button 
            onClick={() => setReelsTab('foryou')}
            className={cn(
              "px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all", 
              reelsTab === 'foryou' ? "bg-white text-black shadow-lg" : "text-white/60 hover:text-white"
            )}
          >
            {t('for_you') || 'Sizin İçin'}
          </button>
          <button 
            onClick={() => setReelsTab('explore')}
            className={cn(
              "px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5", 
              reelsTab === 'explore' ? "bg-white text-black shadow-lg" : "text-white/60 hover:text-white"
            )}
          >
            <Zap size={12} className={cn("fill-current", reelsTab === 'explore' ? "text-black" : "text-white/60")} />
            <span>{t('explore') || 'Keşfet'}</span>
          </button>
        </div>

        {/* Empty Right Spacer */}
        <div className="w-12 h-12" />
      </div>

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
    </div>
  );
};
