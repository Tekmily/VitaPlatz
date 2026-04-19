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
import React from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  MessageCircle, 
  Share2, 
  Music, 
  UserPlus, 
  Heart,
  MoreVertical,
  Zap,
  Activity
} from 'lucide-react';
import { ReelsPlayer } from '../MediaPlayer/ReelsPlayer';
import { DEMO_POSTS, DEMO_USERS } from '@/types';
import { Avatar, Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn, formatNumber } from '@/lib/utils';

/**
 * PURPOSE:
 * Reels (Kısa Video) akış bileşeni.
 */
export const Reels: React.FC = () => {
  const { showToast, currentUser, posts, likePost, setActiveSheet, setActivePostId, setActiveTab, startReelId, setStartReelId } = useAppContext();
  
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
        return parseTime(a.timestamp) - parseTime(b.timestamp); // Smallest time difference (newest) first
      });

    // If there is a startReelId, find it and bring it to the top
    if (startReelId) {
      const targetIndex = filteredAndSorted.findIndex(r => r.id === startReelId);
      if (targetIndex > -1) {
        const targetReel = filteredAndSorted.splice(targetIndex, 1)[0];
        filteredAndSorted.unshift(targetReel);
      }
    }
    
    return filteredAndSorted;
  }, [posts, startReelId]);

  // Clean the startReelId when component unmounts to prevent stale state linking
  React.useEffect(() => {
    return () => {
      setStartReelId(null);
    };
  }, [setStartReelId]);

  return (
    <div className="h-full w-full bg-black overflow-y-scroll snap-y snap-mandatory no-scrollbar">
      {reels.map((reel, index) => {
        const user = DEMO_USERS.find(u => u.id === reel.userId) || DEMO_USERS[0];
        const isLiked = reel.likedBy?.includes(currentUser.id);
        
        return (
          <div key={reel.id} className="h-full w-full snap-start relative">
            <ReelsPlayer 
              url={reel.media || ''} 
              autoPlay={index === 0}
              className="absolute inset-0 w-full h-full"
              onClose={() => setActiveTab(0)}
            />

            {/* Reels Sidebar */}
            <div className="absolute right-4 bottom-32 flex flex-col gap-6 z-30 pointer-events-auto">
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={() => likePost(reel.id)}
                  className={cn(
                    "w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center transition-colors",
                    isLiked ? "text-lime-primary" : "text-white hover:text-lime-primary"
                  )}
                >
                  <Heart size={28} fill={isLiked ? "currentColor" : "none"} />
                </button>
                <span className="text-[10px] font-bold text-white drop-shadow-md" title={reel.likes.toString()}>{formatNumber(reel.likes)}</span>
              </div>
              
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={() => {
                    setActivePostId(reel.id);
                    setActiveSheet('comments');
                  }}
                  className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-lime-primary transition-colors"
                >
                  <MessageCircle size={28} />
                </button>
                <span className="text-[10px] font-bold text-white drop-shadow-md" title={reel.comments.toString()}>{formatNumber(reel.comments)}</span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={() => {
                    setActivePostId(reel.id);
                    setActiveSheet('share');
                  }}
                  className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-lime-primary transition-colors"
                >
                  <Share2 size={28} />
                </button>
                <span className="text-[10px] font-bold text-white drop-shadow-md">Paylaş</span>
              </div>

              <button className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-lime-primary transition-colors">
                <MoreVertical size={24} />
              </button>
            </div>

            {/* Reels Bottom Info */}
            <div className="absolute bottom-6 left-6 right-20 z-30 space-y-4 pointer-events-auto">
              <div className="flex items-center gap-3">
                <Avatar src={user.avatar} size="md" className="border-2 border-lime-primary shadow-lg" />
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-sm drop-shadow-md">@{user.username}</span>
                  <Button variant="primary" size="xs" className="h-7 px-3 text-[10px] font-black uppercase tracking-widest shadow-lg">Takip Et</Button>
                </div>
              </div>

              <p className="text-white/90 text-sm line-clamp-2 leading-relaxed drop-shadow-md">
                {reel.content}
              </p>

              <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md w-fit px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
                <Music size={12} className="text-lime-primary animate-spin-slow" />
                <span className="text-[10px] font-medium text-white/90">Orijinal Ses - {user.name}</span>
              </div>
            </div>

            {/* AI Scout Badge */}
            <div className="absolute top-24 left-6 z-30 pointer-events-auto">
              <div className="flex items-center gap-2 bg-lime-primary text-black px-3 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-[0_0_20px_rgba(212,255,0,0.3)]">
                <Zap size={14} fill="black" />
                AI Scout Highlight
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
