import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, Music, ChevronLeft, MoreVertical, PlusSquare, UserPlus, UserCheck, X } from 'lucide-react';
import { DEMO_USERS } from '@/types';
import { Avatar, Button, Badge } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

const REELS_DATA = [
  { id: 'r1', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-training-on-the-field-31221-large.mp4', user: DEMO_USERS[0], likes: '12.4K', comments: '450', gifts: '120', caption: 'Training never stops! ⚽🔥' },
  { id: 'r2', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-dribbling-the-ball-31222-large.mp4', user: DEMO_USERS[1], likes: '8.2K', comments: '230', gifts: '85', caption: 'Handles on point. 🏀✨' },
  { id: 'r3', video: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-in-a-gym-31224-large.mp4', user: DEMO_USERS[5], likes: '45.1K', comments: '1.2K', gifts: '240', caption: 'Elite power. 🥊💪' },
  { id: 'r4', video: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-playing-basketball-in-an-outdoor-court-31223-large.mp4', user: DEMO_USERS[2], likes: '5.6K', comments: '120', gifts: '45', caption: 'Sunset buckets. 🌅🏀' },
  { id: 'r5', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-training-with-a-skipping-rope-in-a-gym-31225-large.mp4', user: DEMO_USERS[3], likes: '3.4K', comments: '85', gifts: '30', caption: 'Speed work. ⚡️' },
  { id: 'r6', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-kicking-the-ball-in-the-field-31226-large.mp4', user: DEMO_USERS[4], likes: '15.2K', comments: '340', gifts: '110', caption: 'Top bins only! 🎯⚽️' },
  { id: 'r7', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-making-a-slam-dunk-31227-large.mp4', user: DEMO_USERS[6], likes: '22.1K', comments: '560', gifts: '150', caption: 'Flight mode. ✈️🏀' },
  { id: 'r8', video: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-hitting-the-punching-bag-31228-large.mp4', user: DEMO_USERS[7], likes: '7.8K', comments: '190', gifts: '60', caption: 'Morning grind. 🥊🔥' },
  { id: 'r9', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-dribbling-the-ball-31229-large.mp4', user: DEMO_USERS[8], likes: '11.4K', comments: '280', gifts: '95', caption: 'Magic feet. ✨⚽️' },
  { id: 'r10', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-shooting-a-hoop-31230-large.mp4', user: DEMO_USERS[9], likes: '9.3K', comments: '210', gifts: '80', caption: 'Nothing but net. 🏀👌' },
  { id: 'r11', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-practicing-with-the-ball-31231-large.mp4', user: DEMO_USERS[10], likes: '6.7K', comments: '150', gifts: '45', caption: 'Skills session. ⚽️💫' },
  { id: 'r12', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-dribbling-the-ball-31232-large.mp4', user: DEMO_USERS[11], likes: '13.2K', comments: '320', gifts: '110', caption: 'Ankle breaker. 🏀💀' },
  { id: 'r13', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-running-with-the-ball-31233-large.mp4', user: DEMO_USERS[12], likes: '8.9K', comments: '240', gifts: '75', caption: 'Full speed ahead. ⚽️🏃‍♂️' },
  { id: 'r14', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-jumping-to-make-a-hoop-31234-large.mp4', user: DEMO_USERS[13], likes: '10.5K', comments: '270', gifts: '90', caption: 'Air time. 🏀💨' },
  { id: 'r15', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-making-a-goal-31235-large.mp4', user: DEMO_USERS[14], likes: '18.4K', comments: '420', gifts: '135', caption: 'Match winner! ⚽️🏆' },
  { id: 'r16', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-practicing-dribbling-31236-large.mp4', user: DEMO_USERS[15], likes: '7.2K', comments: '180', gifts: '55', caption: 'Work in silence. 🏀🤫' },
  { id: 'r17', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-training-with-cones-31237-large.mp4', user: DEMO_USERS[16], likes: '5.1K', comments: '130', caption: 'Agility is key. ⚽️⚡️' },
  { id: 'r18', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-shooting-from-distance-31238-large.mp4', user: DEMO_USERS[17], likes: '14.6K', comments: '350', caption: 'Range for days. 🏀🏹' },
  { id: 'r19', video: 'https://assets.mixkit.co/videos/preview/mixkit-football-player-doing-juggling-tricks-31239-large.mp4', user: DEMO_USERS[18], likes: '25.3K', comments: '680', caption: 'Juggling masterclass. ⚽️🪄' },
  { id: 'r20', video: 'https://assets.mixkit.co/videos/preview/mixkit-basketball-player-making-a-layup-31240-large.mp4', user: DEMO_USERS[19], likes: '11.8K', comments: '290', caption: 'Smooth finish. 🏀✨' },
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
  const { setActiveSheet, showToast, setActiveTab, currentUser, setPendingStoryMedia, setActiveOverlay } = useAppContext();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showHeart, setShowHeart] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [isCommentsExpanded, setIsCommentsExpanded] = useState(false);
  const [isSharesExpanded, setIsSharesExpanded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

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
    if (isCommentsExpanded || isSharesExpanded) {
      setIsCommentsExpanded(false);
      setIsSharesExpanded(false);
      return;
    }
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

  const handleShareToStory = () => {
    // Reels are already in vertical format, so they are "suitable"
    const isSuitable = true;

    if (isSuitable) {
      showToast('Reels hikayenizde paylaşıldı! 🚀');
    } else {
      setPendingStoryMedia(reel.video);
      setActiveOverlay('story-create');
    }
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

      {/* Play/Pause Overlay */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="bg-black/40 rounded-full p-4 backdrop-blur-sm">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-30 cursor-pointer" onClick={(e) => {
        if (videoRef.current) {
          const rect = e.currentTarget.getBoundingClientRect();
          const pos = (e.clientX - rect.left) / rect.width;
          videoRef.current.currentTime = pos * videoRef.current.duration;
        }
      }}>
        <div 
          className="h-full bg-lime-primary transition-all duration-100" 
          style={{ width: `${progress}%` }}
        />
      </div>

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
          <Button 
            variant="glass" 
            size="icon" 
            className={cn("hover:scale-110 transition-transform rounded-full", isCommentsExpanded ? "text-lime-primary" : "text-white")} 
            onClick={() => setIsCommentsExpanded(!isCommentsExpanded)}
          >
            <MessageCircle size={24} />
          </Button>
          <span className="text-[10px] font-bold text-white drop-shadow-md">{reel.comments}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Button 
            variant="glass" 
            size="icon" 
            className="hover:scale-110 transition-transform rounded-full text-white" 
            onClick={handleShareToStory}
          >
            <PlusSquare size={24} />
          </Button>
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

        <Button variant="glass" size="icon" className="text-white hover:scale-110 transition-transform rounded-full" onClick={() => showToast('Menü')}>
          <MoreVertical size={24} />
        </Button>

        <div className="w-8 h-8 rounded-full border border-white/20 p-1 animate-spin-slow">
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-lime-primary to-cyan-400 flex items-center justify-center">
            <Music size={10} className="text-black" />
          </div>
        </div>
      </div>

      {/* Expandable Comments Panel */}
      <AnimatePresence>
        {isCommentsExpanded && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 z-30 rounded-t-[2.5rem]"
          >
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto no-scrollbar pb-safe">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-sm uppercase tracking-widest text-lime-primary">Yorumlar</h3>
                <button onClick={() => setIsCommentsExpanded(false)} className="text-white/40 hover:text-white"><X size={20} /></button>
              </div>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex gap-3">
                  <Avatar src={`https://i.pravatar.cc/150?u=${i + 20}`} size="sm" />
                  <div className="flex-1 space-y-1">
                    <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-bold text-lime-primary">Sporcu {i}</span>
                        <span className="text-[8px] text-white/20">{i}s önce</span>
                      </div>
                      <p className="text-xs text-white/80 leading-tight">Bu hareket çok zor, nasıl yaptın? 🤯🔥</p>
                    </div>
                    <div className="flex items-center gap-4 px-2">
                      <button className="text-[9px] font-bold text-white/40 hover:text-red-500 flex items-center gap-1 transition-colors">
                        <Heart size={10} /> Beğen
                      </button>
                      <button className="text-[9px] font-bold text-white/40 hover:text-lime-primary transition-colors">
                        Yanıtla
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button 
                className="w-full py-3 text-[10px] text-lime-primary font-black uppercase tracking-widest hover:bg-lime-primary/10 rounded-2xl border border-lime-primary/20 transition-all"
                onClick={() => setActiveSheet('comments')}
              >
                Tüm yorumları gör
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Shares Panel */}
      <AnimatePresence>
        {isSharesExpanded && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 z-30 rounded-t-[2.5rem]"
          >
            <div className="p-6 space-y-4 max-h-[40vh] overflow-y-auto no-scrollbar pb-safe">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-sm uppercase tracking-widest text-lime-primary">Hikayesine Ekleyenler</h3>
                <button onClick={() => setIsSharesExpanded(false)} className="text-white/40 hover:text-white"><X size={20} /></button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between bg-white/5 p-3 rounded-2xl border border-white/5 group">
                    <div className="flex items-center gap-3">
                      <Avatar src={`https://i.pravatar.cc/150?u=${i + 30}`} size="sm" />
                      <span className="text-xs font-bold text-white">Kullanıcı {i}</span>
                    </div>
                    <Button variant="glass" size="xs" className="opacity-0 group-hover:opacity-100 h-7 text-[8px] font-black uppercase tracking-widest">Profile Git</Button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Info */}
      <div className="absolute bottom-10 left-6 right-16 z-20 pointer-events-none">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-3 pointer-events-auto cursor-pointer group" onClick={() => showToast('Profile gidiliyor')}>
            <Avatar src={reel.user.avatar} size="md" className="transition-all shadow-xl" />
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
