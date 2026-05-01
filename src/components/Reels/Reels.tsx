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
import { motion, useMotionValue, useTransform, useMotionTemplate } from 'motion/react';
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
  Plus
} from 'lucide-react';
import { ReelsPlayer } from '../MediaPlayer/ReelsPlayer';
import { Avatar, Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn, formatNumber } from '@/lib/utils';
import { User } from '@/types';

/**
 * PURPOSE:
 * Reels (Kısa Video) akış bileşeni.
 * Scroll animasyonları state update yerine 'useMotionValue' kullanılarak performanslı hale getirilmiştir.
 */
export const Reels: React.FC = () => {
  const { showToast, currentUser, posts, likePost, setActiveSheet, setActivePostId, setActiveTab, startReelId, setStartReelId, setActiveOverlay, updatePresence, users } = useAppContext();
  const [activeIndex, setActiveIndex] = useState(0);
  const [page, setPage] = useState(1);
  const listRef = useRef<any>(null);
  
  // Yüksek performanslı animasyon hesaplamaları için MotionValue
  const scrollY = useMotionValue(0);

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

  const reelsToShow = React.useMemo(() => reels.slice(0, page * 10), [reels, page]);

  React.useEffect(() => {
    return () => {
      setStartReelId(null);
    };
  }, [setStartReelId]);

  // Virtual Row Renderer
  const Row = ({ index, style }: any) => {
    const reel = reelsToShow[index];
    
    // Height style nesnesinden string / number gelebilir ve 0 olabilir
    const height = typeof style.height === 'number' && style.height > 0 ? style.height : 800; // guard 
    const itemPosition = index * height;

    // Uzaklaştıkça küçülür (0.6), merkeze geldikçe büyür (1.0)
    const scale = useTransform(
      scrollY,
      [itemPosition - height, itemPosition, itemPosition + height],
      [0.6, 1, 0.6]
    );

    // Uzaklaştıkça saydamlaşır (0.0), merkeze geldikçe opaklaşır (1.0)
    const opacity = useTransform(
      scrollY,
      [itemPosition - height * 0.8, itemPosition, itemPosition + height * 0.8],
      [0, 1, 0]
    );

    // Merkeze doğru çekim efekti (y ekseninde kayma)
    const y = useTransform(
      scrollY,
      [itemPosition - height, itemPosition, itemPosition + height],
      [80, 0, -80]
    );

    const blurTransform = useTransform(
      scrollY,
      [itemPosition - height, itemPosition, itemPosition + height],
      [12, 0, 12]
    );
    const filter = useMotionTemplate`blur(${blurTransform}px)`;

    if (!reel) return null;

    const user = (users.find(u => u.id === reel.authorId) || users[0] || { id: reel.authorId || '', name: 'Unknown User', avatar: '', username: 'unknown', isVerified: false }) as User;
    const isLiked = reel.likedBy?.includes(currentUser.id);

    return (
      <motion.div 
        style={{ 
          ...style, 
          scale, 
          opacity, 
          y,
          filter,
          willChange: 'transform, opacity, filter',
          zIndex: index === activeIndex ? 10 : 0
        }}
        className="relative w-full h-full snap-start origin-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-20 pointer-events-none" />
        <ReelsPlayer 
          url={reel.media || ''} 
          autoPlay={index === activeIndex}
          preload={Math.abs(index - activeIndex) <= 1}
          className="absolute inset-0 w-full h-full object-cover"
          onClose={() => setActiveTab(0)}
        />
        {/* Reels Sidebar */}
        <div className="absolute right-4 bottom-32 flex flex-col gap-6 z-30 pointer-events-auto">
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={() => likePost(reel.id)}
              className={cn(
                "w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center transition-all shadow-xl",
                isLiked ? "text-[var(--accent-color)] scale-110" : "text-white hover:text-[var(--accent-color)] hover:scale-105"
              )}
            >
              <Heart size={isLiked ? 28 : 26} fill={isLiked ? "currentColor" : "none"} strokeWidth={isLiked ? 2 : 1.5} />
            </button>
            <span className="text-[10px] font-bold text-white drop-shadow-md" title={reel.likes.toString()}>{formatNumber(reel.likes)}</span>
          </div>
          
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={() => {
                setActivePostId(reel.id);
                setActiveSheet('comments');
              }}
              className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-white/80 hover:scale-105 transition-all shadow-xl"
            >
              <MessageCircle size={26} strokeWidth={1.5} />
            </button>
            <span className="text-[10px] font-bold text-white drop-shadow-md" title={reel.comments.toString()}>{formatNumber(reel.comments)}</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={() => {
                setActivePostId(reel.id);
                setActiveSheet('share');
              }}
              className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-white/80 hover:scale-105 transition-all shadow-xl"
            >
              <Share2 size={26} strokeWidth={1.5} />
            </button>
            <span className="text-[10px] font-bold text-white drop-shadow-md">Paylaş</span>
          </div>
        </div>

        {/* Info */}
        <div className="absolute bottom-6 left-6 right-20 z-30 space-y-4 pointer-events-auto">
          <div className="flex items-center gap-3">
            <Avatar src={user.avatar} size="md" className="border-2 border-[var(--accent-color)] shadow-lg" />
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm drop-shadow-md shadow-black">@{user.username}</span>
              <Button variant="outline" size="xs" className="h-7 px-3 text-[10px] font-black tracking-widest text-white border-white/30 bg-black/20 hover:bg-[var(--accent-color)] hover:border-[var(--accent-color)] hover:text-black backdrop-blur-sm cut-corner transition-all">Takip Et</Button>
            </div>
          </div>
          <p className="text-white/95 text-sm line-clamp-2 leading-relaxed drop-shadow-md font-medium">{reel.content}</p>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="h-full w-full bg-black overflow-hidden relative reels-container">
      {/* Create Button Overlay */}
      <div className="absolute top-6 left-6 z-40">
        <button 
          onClick={() => setActiveOverlay('reels-create')}
          className="group flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/10 pl-2 pr-5 py-2 hover:bg-[var(--accent-color)] hover:text-black hover:border-[var(--accent-color)] transition-all shadow-2xl cut-corner"
        >
          <div className="w-8 h-8 flex items-center justify-center text-white group-hover:text-black transition-colors rounded-full border border-white/20 group-hover:border-black/20">
            <Plus size={18} strokeWidth={3} />
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-black">Reels Oluştur</span>
        </button>
      </div>

      {/* @ts-ignore */}
      <AutoSizer>
        {({ height, width }: any) => {
          const VirtualList = List as any;
          return (
            <VirtualList
              className="snap-y snap-mandatory no-scrollbar scroll-smooth"
              height={height || 800}
              width={width || 400}
              itemCount={reelsToShow.length}
              itemSize={height || 800}
              onItemsRendered={({ visibleStartIndex, visibleStopIndex }: any) => {
                setActiveIndex(visibleStartIndex);
                if (visibleStopIndex >= reelsToShow.length - 2 && reelsToShow.length < reels.length) {
                  setPage(p => p + 1);
                }
              }}
              onScroll={({ scrollOffset }: any) => {
                // Sadece MotionValue güncellenir, React state güncellenmez (Çok Yüksek Performans)
                scrollY.set(scrollOffset);
              }}
            >
              {Row as any}
            </VirtualList>
          );
        }}
      </AutoSizer>
    </div>
  );
};
