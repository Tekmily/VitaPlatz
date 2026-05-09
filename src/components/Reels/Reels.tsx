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

/**
 * PURPOSE:
 * Reels (Kısa Video) akış bileşeni.
 * Scroll animasyonları state update yerine 'useMotionValue' kullanılarak performanslı hale getirilmiştir.
 */
export const Reels: React.FC = () => {
  const { showToast, currentUser, posts, likePost, setActiveSheet, setActivePostId, startReelId, setStartReelId, setActiveOverlay, updatePresence, users } = useAppContext();
  const { setActiveTab } = useUIStore();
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
  const ReelRow = ({ index, reel, style, activeIndex, currentUser, users, likePost, setActiveSheet, setActivePostId, setActiveOverlay, showToast, scrollY, height }: any) => {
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

    if (!reel) return null;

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
        
        {/* Video Background - Only render if media exists */}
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

        {/* Double Click Like Area */}
        <div 
          className="absolute inset-0 z-30"
          onDoubleClick={() => {
            if (!isLiked) likePost(reel.id);
            showToast("Beğenildi! ❤️");
          }}
        />
        
        {/* Interaction Layer */}
        <motion.div 
          style={{ opacity: interactionOpacity }}
          className="absolute inset-0 z-[100] select-none pointer-events-none"
        >
          {/* Right Sidebar */}
          <div className="absolute right-4 bottom-28 flex flex-col gap-6 pointer-events-auto">
            {/* Profile */}
            <div className="flex flex-col items-center mb-2">
              <div 
                className="relative cursor-pointer ring-2 ring-white rounded-full transition-transform active:scale-95 group"
                onClick={(e) => { e.stopPropagation(); setActiveOverlay('profile'); setActivePostId(user.id); }}
              >
                <Avatar src={user.avatar} size="md" className="border border-black group-hover:border-lime-primary transition-colors" />
                {!isFollowed && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFollowed(true);
                      showToast(`${user.username} takip edildi!`);
                    }}
                    className="absolute -bottom-2 left-1/2 -track-x-1/2 -translate-x-1/2 w-5 h-5 bg-lime-primary rounded-full flex items-center justify-center text-black shadow-xl"
                  >
                    <Plus size={14} strokeWidth={3} />
                  </button>
                )}
              </div>
            </div>

            {/* Like */}
            <div className="flex flex-col items-center gap-1">
              <button 
                onClick={(e) => { e.stopPropagation(); likePost(reel.id); }}
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all bg-black/60 backdrop-blur-2xl border-2 border-white/30 shadow-2xl active:scale-90",
                  isLiked ? "text-red-500 scale-110 border-red-500/50" : "text-white hover:border-white/60"
                )}
              >
                <Heart size={32} fill={isLiked ? "currentColor" : "none"} strokeWidth={3} />
              </button>
              <span className="text-[12px] font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)] uppercase tracking-tighter">
                {formatNumber(reel.likes)}
              </span>
            </div>
            
            {/* Comments */}
            <div className="flex flex-col items-center gap-1">
              <button 
                onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('comments'); }}
                className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-2xl border-2 border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90 shadow-2xl"
              >
                <MessageCircle size={32} strokeWidth={2.5} />
              </button>
              <span className="text-[12px] font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)] uppercase tracking-tighter">
                {formatNumber(reel.comments)}
              </span>
            </div>

            {/* Share */}
            <div className="flex flex-col items-center gap-1">
              <button 
                onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('share'); }}
                className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-2xl border-2 border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-90 shadow-2xl"
              >
                <Share2 size={30} strokeWidth={2.5} />
              </button>
              <span className="text-[12px] font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)] uppercase tracking-tighter">Paylaş</span>
            </div>

            {/* Awards */}
            <div className="flex flex-col items-center gap-1">
              <button 
                onClick={(e) => { e.stopPropagation(); setActivePostId(reel.id); setActiveSheet('gift'); }}
                className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:text-yellow-400 transition-all active:scale-90 shadow-xl"
              >
                <Gift size={26} strokeWidth={2} />
              </button>
              <span className="text-[11px] font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,1)] uppercase tracking-tighter">Hediye</span>
            </div>

            {/* Music */}
            <div className="mt-2 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-black/80 border-4 border-white/20 p-1 animate-spin-slow group-hover:border-white/40 transition-colors" style={{ animationDuration: '8s' }}>
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-lime-primary/40 to-black overflow-hidden flex items-center justify-center">
                  <Music size={16} className="text-white/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Content */}
          <div className="absolute bottom-10 left-4 right-20 space-y-4 pointer-events-auto">
            <div className="flex items-center gap-3">
              <div 
                className="cursor-pointer flex items-center gap-2 group p-1" 
                onClick={(e) => { e.stopPropagation(); setActiveOverlay('profile'); setActivePostId(user.id); }}
              >
                <span className="text-white font-bold text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,1)] group-hover:underline">
                  @{user.username}
                </span>
                {user.isVerified && <Zap size={16} className="text-lime-primary fill-lime-primary" />}
              </div>
              <Button 
                variant="outline" 
                size="xs" 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  setIsFollowed(!isFollowed);
                  if(!isFollowed) showToast("Takip edildi!");
                }}
                className={cn(
                  "h-8 px-5 text-[11px] font-black tracking-widest border-white/50 cut-corner transition-all shadow-xl",
                  isFollowed ? "bg-white text-black border-white" : "bg-black/60 text-white hover:bg-white hover:text-black"
                )}
              >
                {isFollowed ? "TAKİP EDİLİYOR" : "TAKİP ET"}
              </Button>
            </div>
            
            <div className="max-w-[90%] bg-black/20 backdrop-blur-sm p-4 rounded-2xl border border-white/5 shadow-2xl">
              <p className="text-white text-sm line-clamp-2 leading-relaxed drop-shadow-sm font-semibold">
                {reel.content}
              </p>
              
              <div className="flex items-center gap-2 text-white/90 text-[10px] mt-4 font-bold tracking-widest uppercase opacity-80">
                <Music size={12} />
                <div className="flex overflow-hidden w-40">
                  <p className="animate-marquee whitespace-nowrap">
                    Orijinal Ses - {user.name} • Professional Member
                  </p>
                </div>
              </div>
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
            />
        </div>
      ))}
    </div>
  );
};
