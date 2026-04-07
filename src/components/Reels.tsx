import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, Music, ChevronLeft, MoreVertical, PlusSquare, UserPlus, UserCheck } from 'lucide-react';
import { DEMO_USERS } from '@/types';
import { Avatar, Button, Badge } from './ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

const REELS_DATA = [
  { id: 'r1', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-training-on-the-field-31221-large.mp4', user: DEMO_USERS[0], likes: '12.4K', comments: '450', caption: 'Training never stops! ⚽🔥' },
  { id: 'r2', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-dribbling-the-ball-31222-large.mp4', user: DEMO_USERS[1], likes: '8.2K', comments: '230', caption: 'Handles on point. 🏀✨' },
  { id: 'r3', video: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-in-a-gym-31224-large.mp4', user: DEMO_USERS[5], likes: '45.1K', comments: '1.2K', caption: 'Elite power. 🥊💪' },
];

export const Reels: React.FC = () => {
  const { setActiveOverlay } = useAppContext();
  
  return (
    <div className="h-[calc(100vh-64px)] md:h-screen w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-bg-primary relative" data-swipe-ignore="true">
      {REELS_DATA.map((reel) => (
        <ReelItem key={reel.id} reel={reel} />
      ))}
    </div>
  );
};

const ReelItem: React.FC<{ reel: any }> = ({ reel }) => {
  const { setActiveSheet, showToast, setActiveTab, currentUser } = useAppContext();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showHeart, setShowHeart] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const playPromise = videoRef.current?.play();
            if (playPromise !== undefined) {
              playPromise.catch(error => {
                if (error.name !== 'AbortError') {
                  console.error('Play failed:', error);
                }
              });
            }
            setIsPlaying(true);
          } else {
            videoRef.current?.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.6 }
    );

    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  const handleVideoClick = () => {
    if (isPlaying) {
      videoRef.current?.pause();
      setIsPlaying(false);
    } else {
      const playPromise = videoRef.current?.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          if (error.name !== 'AbortError') {
            console.error('Play failed:', error);
          }
        });
      }
      setIsPlaying(true);
    }
  };

  const handleDoubleTap = () => {
    setShowHeart(true);
    setLiked(true);
    setTimeout(() => setShowHeart(false), 800);
  };

  return (
    <div className="relative h-full w-full snap-start flex items-center justify-center bg-bg-primary overflow-hidden">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        loop
        muted={isMuted}
        playsInline
        onClick={handleVideoClick}
        onDoubleClick={handleDoubleTap}
      >
        <source src={reel.video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay Controls */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

      {/* Top Controls removed as per request */}

      {/* Side Actions - Now Bottom Right */}
      <div className="absolute right-4 bottom-10 flex flex-col items-center gap-4 z-20">
        <div className="flex flex-col items-center gap-1">
          <Button 
            variant="glass"
            size="icon"
            className={cn("hover:scale-110 transition-transform rounded-full", liked ? "text-red-500" : "text-white")}
            onClick={() => setLiked(!liked)}
          >
            <Heart size={24} fill={liked ? "currentColor" : "none"} />
          </Button>
          <span className="text-[10px] font-bold text-white drop-shadow-md">{reel.likes}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Button variant="glass" size="icon" className="text-white hover:scale-110 transition-transform rounded-full" onClick={() => setActiveSheet('comments')}>
            <MessageCircle size={24} />
          </Button>
          <span className="text-[10px] font-bold text-white drop-shadow-md">{reel.comments}</span>
        </div>

        <Button variant="glass" size="icon" className="text-white hover:scale-110 transition-transform rounded-full" onClick={() => setActiveSheet('share')}>
          <Share2 size={24} />
        </Button>

        <Button 
          variant="glass"
          size="icon"
          className={cn("hover:scale-110 transition-transform rounded-full", bookmarked ? "text-lime-primary" : "text-white")}
          onClick={() => {
            setBookmarked(!bookmarked);
            showToast(bookmarked ? 'Kaydedilenlerden çıkarıldı' : 'Kaydedildi');
          }}
        >
          <Bookmark size={24} fill={bookmarked ? "currentColor" : "none"} />
        </Button>

        <Button variant="glass" size="icon" className="text-white hover:scale-110 transition-transform rounded-full" onClick={() => showToast('Seçenekler')}>
          <MoreVertical size={24} />
        </Button>

        <div className="w-8 h-8 rounded-full border border-white/20 p-1 animate-spin-slow">
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-lime-primary to-cyan-400 flex items-center justify-center">
            <Music size={10} className="text-black" />
          </div>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-10 left-6 right-16 z-20 pointer-events-none">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-3 pointer-events-auto cursor-pointer group" onClick={() => showToast('Profile gidiliyor')}>
            <Avatar src={reel.user.avatar} size="md" className="border-2 border-white/20 group-hover:border-lime-primary transition-all shadow-xl" />
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-black text-sm text-white drop-shadow-lg tracking-tight">@{reel.user.username}</span>
                {reel.user.id !== currentUser.id && (
                  <Button 
                    variant="glass" 
                    size="xs" 
                    className="h-6 w-6 p-0 flex items-center justify-center text-white border-white/20"
                    onClick={(e) => {
                      e.stopPropagation();
                      showToast('Takip edildi');
                    }}
                  >
                    <UserPlus size={12} />
                  </Button>
                )}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 bg-lime-primary rounded-full animate-pulse" />
                <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">CANLI</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-white drop-shadow-md line-clamp-2 font-medium max-w-xs leading-relaxed">
              {reel.caption}
            </p>
            <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md w-fit px-3 py-1.5 rounded-full border border-white/5">
              <Music size={12} className="text-lime-primary animate-spin-slow" />
              <span className="text-[10px] text-white/80 font-black uppercase tracking-widest truncate max-w-[150px]">
                {reel.user.name} • Orijinal Ses
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Double Tap Heart */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
          >
            <Heart size={120} fill="#ef4444" className="text-red-500 drop-shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
