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
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Share2, Gift, ChevronLeft, Users, Send } from 'lucide-react';
import { DEMO_USERS } from '@/types';
import { Avatar, Button } from '../ui/UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

const LIVE_DATA = [
  { id: 'l1', user: DEMO_USERS[5], title: 'Elite MMA Training', viewers: 1240, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l2', user: DEMO_USERS[0], title: 'Morning Football Drills', viewers: 850, image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l3', user: DEMO_USERS[1], title: 'Basketball Skills Lab', viewers: 2100, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l4', user: DEMO_USERS[2], title: 'Street Ball Session', viewers: 560, image: 'https://images.unsplash.com/photo-1519861531473-920036214751?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l5', user: DEMO_USERS[3], title: 'Tennis Pro Practice', viewers: 1100, image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l6', user: DEMO_USERS[4], title: 'Goalie Masterclass', viewers: 420, image: 'https://images.unsplash.com/photo-1510566337590-2fc1f21d0faa?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l7', user: DEMO_USERS[6], title: 'Dunk Contest Prep', viewers: 3200, image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l8', user: DEMO_USERS[7], title: 'Heavy Bag Workout', viewers: 980, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l9', user: DEMO_USERS[8], title: 'Futsal Highlights', viewers: 1500, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l10', user: DEMO_USERS[9], title: '3-Point Shootout', viewers: 2400, image: 'https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l11', user: DEMO_USERS[10], title: 'Free Kick Practice', viewers: 750, image: 'https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l12', user: DEMO_USERS[11], title: 'Crossover King', viewers: 1800, image: 'https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l13', user: DEMO_USERS[12], title: 'Speed & Agility', viewers: 620, image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l14', user: DEMO_USERS[13], title: 'Vertical Jump Training', viewers: 1300, image: 'https://images.unsplash.com/photo-1518611012118-2969c6370238?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l15', user: DEMO_USERS[14], title: 'Match Day Warmup', viewers: 2800, image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l16', user: DEMO_USERS[15], title: 'Defensive Drills', viewers: 450, image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l17', user: DEMO_USERS[16], title: 'Tactical Analysis', viewers: 320, image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l18', user: DEMO_USERS[17], title: 'Shooting Form Fix', viewers: 1600, image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l19', user: DEMO_USERS[18], title: 'Freestyle Football', viewers: 4500, image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1920&q=80' },
  { id: 'l20', user: DEMO_USERS[19], title: 'Late Night Hoops', viewers: 900, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1920&q=80' },
];

const MOCK_MESSAGES = [
  { id: 1, user: 'Alex', text: 'Incredible skills! 🔥' },
  { id: 2, user: 'Sarah', text: 'Where is this court? 📍' },
  { id: 3, user: 'Mike', text: 'Sent a gift! 💎' },
  { id: 4, user: 'Elena', text: 'Let\'s play next week!' },
];

export const Live: React.FC = () => {
  const { setActiveOverlay } = useAppContext();
  return (
    <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-bg-primary relative" data-swipe-ignore="true">
      {LIVE_DATA.map((live) => (
        <LiveItem key={live.id} live={live} />
      ))}
    </div>
  );
};

const LiveItem: React.FC<{ live: any }> = ({ live }) => {
  const { setActiveSheet, showToast, setActiveTab, setActiveProfileUserId, followUser, unfollowUser, currentUser, getVideo } = useAppContext();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState('');
  const [viewers, setViewers] = useState(live.viewers);
  const [liked, setLiked] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [shouldPlay, setShouldPlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  const liveUser = live.user;
  const isFollowing = currentUser?.following?.includes(liveUser.id);

  // Intersection Observer to only play when visible
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setShouldPlay(entry.isIntersecting);
      });
    }, { threshold: 0.6 });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchVideo = async () => {
      const url = await getVideo(live.title);
      setVideoUrl(url);
    };
    fetchVideo();
  }, [live.title, getVideo]);

  useEffect(() => {
    let isMounted = true;
    const video = videoRef.current;
    if (!video || !videoUrl) return;

    const onCanPlay = async () => {
      if (isMounted && shouldPlay && videoRef.current) {
        try {
          const p = videoRef.current.play();
          if (p !== undefined) {
            playPromiseRef.current = p;
            await p;
            if (isMounted && !shouldPlay) videoRef.current.pause();
          }
        } catch (e) {}
      }
    };

    const syncPlayback = async () => {
      try {
        if (shouldPlay) {
          // Play request
          if (video.readyState >= 2) {
            const p = video.play();
            if (p !== undefined) {
              playPromiseRef.current = p;
              await p;
              if (isMounted && !shouldPlay) {
                video.pause();
              }
            }
          } else {
            video.oncanplay = onCanPlay;
          }
        } else {
          // Pause request
          video.oncanplay = null;
          if (playPromiseRef.current) {
            try {
              await playPromiseRef.current;
              if (!shouldPlay) video.pause();
            } catch (e) {
              video.pause();
            }
          } else {
            video.pause();
          }
        }
      } catch (err) {
        // Silently ignore interruption errors as they are expected in fast scroll
        if (err instanceof Error && err.name !== 'AbortError') {
          console.log("Live video playback status:", err.message);
        }
      }
    };

    syncPlayback();

    return () => {
      isMounted = false;
      if (video) {
        video.oncanplay = null;
        // Attempt safe pause
        const p = playPromiseRef.current;
        if (p) {
          p.then(() => {
            try { video.pause(); } catch (e) {}
          }).catch(() => {
            try { video.pause(); } catch (e) {}
          });
        } else {
          try { video.pause(); } catch (e) {}
        }
      }
    };
  }, [videoUrl, shouldPlay]);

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
      setViewers(v => v + Math.floor(Math.random() * 10) - 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), user: 'You', text: input }]);
    setInput('');
  };

  return (
    <div ref={containerRef} className="relative h-full w-full snap-start flex items-center justify-center bg-bg-primary overflow-hidden">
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

      {/* Top Header */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 glass p-1.5 pr-4 cut-corner-sm cursor-pointer" onClick={() => setActiveProfileUserId(liveUser.id)}>
            <Avatar src={liveUser.avatar} size="sm" isLive />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold leading-none">{liveUser.name}</span>
              <span className="text-[8px] text-white/60">{live.title}</span>
            </div>
            <Button 
              variant="primary" 
              size="sm" 
              className={cn("h-6 px-3 text-[8px] ml-2 cut-corner-sm", isFollowing ? "bg-red-500 hover:bg-red-600 border-none" : "")} 
              onClick={handleFollow}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="glass px-3 py-1 cut-corner-sm flex items-center gap-2">
            <Users size={14} className="text-white/60" />
            <span className="text-xs font-bold text-white">{viewers.toLocaleString()}</span>
          </div>
          <div className="bg-red-500 px-3 py-1 cut-corner-sm text-[10px] font-bold live-pulse text-white">
            LIVE
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="absolute bottom-24 left-4 right-20 max-h-[40vh] overflow-y-auto no-scrollbar flex flex-col gap-2 z-20 mask-fade-top">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-2"
            >
              <Avatar src={`https://i.pravatar.cc/150?u=${msg.user}`} size="xs" />
              <div className="glass px-3 py-1.5 cut-corner-sm max-w-full">
                <span className="text-[10px] font-bold text-lime-primary mr-2">{msg.user}</span>
                <span className="text-xs text-white/90">{msg.text}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Bottom Actions */}
      <div className="absolute bottom-6 left-4 right-4 flex items-center gap-3 z-20">
        <div className="flex-1 flex items-center glass cut-corner-sm px-4 py-2">
          <input 
            type="text" 
            placeholder="Say something..." 
            className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/40"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend} className="text-lime-primary pl-2">
            <Send size={18} />
          </button>
        </div>
        
        <Button 
          variant="glass" 
          size="icon" 
          className={cn("shrink-0 transition-colors cut-corner-sm", liked && "text-red-500")}
          onClick={() => {
            setLiked(true);
            showToast('Beğenildi!');
            setTimeout(() => setLiked(false), 1000);
          }}
        >
          <Heart size={22} fill={liked ? "currentColor" : "none"} />
        </Button>
        <Button variant="glass" size="icon" className="shrink-0 cut-corner-sm" onClick={() => setActiveSheet('gift')}>
          <Gift size={22} className="text-yellow-400" />
        </Button>
        <Button variant="glass" size="icon" className="shrink-0 cut-corner-sm" onClick={() => setActiveSheet('share')}>
          <Share2 size={22} />
        </Button>
      </div>
    </div>
  );
};
