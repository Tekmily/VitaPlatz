/**
 * PURPOSE:
 * Kullanıcıların canlı yayınları (Live Streams) dikey olarak kaydırarak izlediği bileşen.
 * 
 * WHY:
 * TikTok/Instagram Live benzeri bir deneyim sunarak kullanıcıların anlık içeriklere
 * (antrenmanlar, maçlar vb.) ulaşmasını ve etkileşime girmesini sağlar.
 * 
 * HOW:
 * - `LIVE_DATA` isimli demo veriyi kullanır.
 * - CSS Scroll Snap (`snap-y snap-mandatory`) ile yayınlar arası geçişi sağlar.
 * - `videoService` üzerinden yayının başlığına uygun dinamik video çeker.
 * - Alt kısımda canlı sohbet (chat) simülasyonu ve etkileşim butonları barındırır.
 * 
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Canlı" sekmesine tıklandığında açılır.
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { Heart, Share2, Gift, ChevronLeft, Users, Send } from 'lucide-react';
import { Avatar, Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';
import { useUIStore } from '@/store/useUIStore';
import { SportBranch } from '@/types/enums';

const SPORT_EMOJIS: Record<SportBranch, string> = {
  'Football': '⚽', 'Motorsport': '🏎️', 'Basketball': '🏀', 'Handball': '🤾', 'Tennis': '🎾',
  'Cycling': '🚴', 'WinterSports': '⛷️', 'Fitness': '🏋️', 'IceHockey': '🏒', 'Volleyball': '🏐',
  'Amateur Football': '⚽', 'American Football': '🏈', 'Rugby': '🏉', 'Hockey': '🏒', 'Boxing': '🥊',
  'MMA': '🥋', 'Club Tennis': '🎾', 'Padel': '🎾', 'Street Basketball': '🏀', 'Beach Volleyball': '🏐',
  'Table Tennis': '🏓', 'Club Table Tennis': '🏓', 'Badminton': '🏸', 'Club Badminton': '🏸',
  'Squash': '🎾', 'Baseball': '⚾', 'Swimming': '🏊'
};

const MOCK_MESSAGES = [
  { id: 1, user: 'Alex', text: 'Incredible skills! 🔥' },
  { id: 2, user: 'Sarah', text: 'Where is this court? 📍' },
  { id: 3, user: 'Mike', text: 'Sent a gift! 💎' },
  { id: 4, user: 'Elena', text: 'Let\'s play next week!' },
];

export const Live: React.FC = () => {
  const { users } = useAppContext();
  const { activeLiveStreamUserId, setActiveLiveStreamUserId } = useUIStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const liveUsers = React.useMemo(() => {
    return users.filter(u => u.isLive);
  }, [users]);

  const liveData = React.useMemo(() => {
    const list = liveUsers.length > 0 ? liveUsers : users.slice(0, 5);
    return list.map((user, idx) => ({
      id: `live-${user.id}-${idx}`,
      user,
      title: `${user.name}'s Training`,
      viewers: 1000 + (idx * 250),
      image: user.avatar
    }));
  }, [liveUsers, users]);

  // Handle direct navigation to a specific live stream from notification
  useEffect(() => {
    if (activeLiveStreamUserId && containerRef.current) {
      const index = liveData.findIndex(item => item.user.id === activeLiveStreamUserId);
      if (index !== -1) {
        setActiveIndex(index);
        containerRef.current.scrollTo({
          top: index * containerRef.current.clientHeight,
          behavior: 'smooth'
        });
        // Clear it after navigating so it doesn't jump back on re-renders
        setActiveLiveStreamUserId(null);
      }
    }
  }, [activeLiveStreamUserId, liveData, setActiveLiveStreamUserId]);

  // Yüksek performanslı animasyon hesaplamaları için MotionValue
  const scrollY = useMotionValue(0);
  const springScrollY = useSpring(scrollY, { stiffness: 300, damping: 30 });

  return (
    <div 
      ref={containerRef}
      className="h-full w-full bg-black overflow-y-scroll snap-y snap-mandatory no-scrollbar relative"
      onScroll={(e) => {
        const container = e.currentTarget;
        const index = Math.round(container.scrollTop / container.clientHeight);
        setActiveIndex(index);
      }}
    >
      {liveData.map((live, index) => (
        <div key={live.id} className="h-full w-full snap-start relative">
             <LiveItem live={live} isActive={index === activeIndex} />
        </div>
      ))}
    </div>
  );
};

const LiveItem: React.FC<{ live: any; isActive: boolean }> = ({ live, isActive }) => {
  const { setActiveSheet, showToast, setActiveProfileUserId, followUser, unfollowUser, currentUser, getVideo, users } = useAppContext();
  const { setActiveTab } = useUIStore();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState('');
  const [viewersCount, setViewersCount] = useState(live.viewers);
  const [liked, setLiked] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [reactions, setReactions] = useState<{ id: number; emoji: string; x: number }[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  const liveUser = live.user;
  const isFollowing = currentUser?.following?.includes(liveUser.id);
  const currentViewers = users.slice(2, 6);

  const sendReaction = (emoji: string) => {
    const newReaction = {
      id: Date.now(),
      emoji,
      x: Math.random() * 60 + 20,
    };
    setReactions(prev => [...prev, newReaction]);
    setTimeout(() => {
      setReactions(prev => prev.filter(r => r.id !== newReaction.id));
    }, 3000);
  };

  useEffect(() => {
    const fetchVideo = async () => {
      const url = await getVideo(live.title);
      setVideoUrl(url);
    };
    fetchVideo();
  }, [live.title, getVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;

    const syncPlayback = async () => {
      try {
        if (isActive) {
          if (video.paused) {
            const p = video.play();
            if (p !== undefined) {
              await p.catch(err => {
                if (err.name !== 'AbortError') console.error("Playback error:", err);
              });
            }
          }
        } else {
          if (!video.paused) {
             video.pause();
          }
        }
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          console.log("Live video playback status error:", err.message);
        }
      }
    };

    syncPlayback();

    return () => {
      if (video && !video.paused) {
          video.pause();
      }
    };
  }, [videoUrl, isActive]);

  const handleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFollowing) {
      unfollowUser(liveUser.id);
    } else {
      followUser(liveUser.id);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setViewersCount(v => v + Math.floor(Math.random() * 10) - 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Yeni katılan kullanıcı bildirimleri (simülasyon)
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const joiners = ['Kullanici1', 'SporSever', 'CanlıTakipci', 'VitaplatzUser'];
        const randomUser = joiners[Math.floor(Math.random() * joiners.length)];
        setMessages(prev => [...prev, { id: Date.now(), user: 'System', text: `${randomUser} katıldı` }]);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), user: 'You', text: input }]);
    setInput('');
  };

  return (
    <div className="relative h-screen w-full snap-start flex items-center justify-center bg-bg-primary overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        {videoUrl ? (
          <video 
            ref={videoRef}
            {...({
              src: videoUrl, 
              className: "w-full h-full object-cover opacity-60",
              muted: true, 
              loop: true, 
              playsInline: true,
              referrerPolicy: "no-referrer"
            } as any)}
          />
        ) : (
          <img 
            src={live.image} 
            className="w-full h-full object-cover opacity-60"
            alt="live stream"
            referrerPolicy="no-referrer"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      {/* Floating Reactions */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <AnimatePresence>
          {reactions.map(r => (
            <motion.div
              key={r.id}
              initial={{ y: '80%', opacity: 1, x: `${r.x}%`, scale: 1 }}
              animate={{ y: '-20%', opacity: 0, scale: 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
              className="absolute bottom-24 text-4xl"
            >
              {r.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Top Header */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
        <div className="flex items-center gap-2">
           <Button variant="glass" size="icon" onClick={() => setActiveTab('feed')} className="rounded-full">
            <ChevronLeft size={20} />
          </Button>
          <div className="bg-red-500 px-3 py-1 cut-corner-sm text-[10px] font-bold live-pulse text-white">
            LIVE
          </div>
          <div className="bg-white/20 backdrop-blur px-3 py-1 cut-corner-sm text-[9px] font-bold text-white flex items-center gap-1">
             {SPORT_EMOJIS[liveUser.branch as SportBranch] || '🏅'}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          {/* User Info Pinned to Top Right */}
          <div className="flex items-center gap-2 bg-black/70 backdrop-blur text-white p-1.5 pr-4 cut-corner-sm cursor-pointer shadow-2xl" onClick={() => setActiveProfileUserId(liveUser.id)}>
            <Avatar 
              src={liveUser.avatar} 
              size="sm" 
              isLive 
              sportEmoji={SPORT_EMOJIS[liveUser.branch as SportBranch] || '🏅'}
            />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold leading-none">{liveUser.name}</span>
              <span className="text-[8px] text-white/80">{live.title}</span>
            </div>
            <Button 
              variant="primary" 
              size="sm" 
              className={cn("h-6 px-3 text-[8px] ml-2 cut-corner-sm", isFollowing ? "bg-red-600 hover:bg-red-700 border-none" : "bg-white text-black hover:bg-gray-200")} 
              onClick={handleFollow}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2 isolate">
              {currentViewers.map((v, i) => (
                <Avatar 
                  key={v.id} 
                  src={v.avatar} 
                  size="xs" 
                  className="border-2 border-black" 
                  sportEmoji={SPORT_EMOJIS[v.branch as SportBranch] || '🏅'}
                />
              ))}
              <div className="w-8 h-8 rounded-full bg-black/70 border-2 border-white flex items-center justify-center text-[8px] font-black text-white">+1.2K</div>
            </div>
            
            <div className="bg-black/70 text-white px-3 py-1 cut-corner-sm flex items-center gap-2">
              <Users size={14} className="text-white/80" />
              <span className="text-xs font-bold text-white">{viewersCount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="absolute bottom-32 left-4 right-20 max-h-[30vh] overflow-y-auto no-scrollbar flex flex-col gap-2 z-20 [mask-image:linear-gradient(to_bottom,transparent,black_30%)]">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-2"
            >
              <Avatar src={`https://i.pravatar.cc/150?u=${msg.user}`} size="xs" />
              <div className="bg-black/60 px-3 py-1.5 cut-corner-sm max-w-full">
                <span className="text-[10px] font-bold text-yellow-300 mr-2">{msg.user}</span>
                <span className="text-xs text-white">{msg.text}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Emoji Reactions Right Side Overlay */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
        {['🔥', '⚽', '👏', '😱', '😍', '🙌'].map(emoji => (
          <button 
            key={emoji} 
            onClick={() => sendReaction(emoji)}
            className="w-10 h-10 rounded-xl bg-black/60 flex items-center justify-center text-xl hover:bg-black/80 transition-all active:scale-90"
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Bottom Actions */}
      <div className="absolute bottom-6 left-4 right-4 flex flex-col gap-4 z-20">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center bg-white/90 text-black cut-corner-sm px-4 py-2">
            <input 
              type="text" 
              placeholder="Say something..." 
              className="bg-transparent border-none outline-none text-sm w-full text-black placeholder:text-gray-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="text-black pl-2">
              <Send size={18} />
            </button>
          </div>
          
          <Button variant="glass" size="icon" className={cn("shrink-0 transition-colors cut-corner-sm bg-black/60 text-white", liked && "text-red-500")}
            onClick={() => {
              setLiked(true);
              sendReaction('❤️');
              setTimeout(() => setLiked(false), 1000);
            }}
          >
            <Heart size={22} fill={liked ? "currentColor" : "none"} />
          </Button>
          <Button variant="glass" size="icon" className="shrink-0 cut-corner-sm bg-black/60 text-white" onClick={() => setActiveSheet('share')}>
            <Share2 size={22} />
          </Button>
        </div>
      </div>
    </div>
  );
};
