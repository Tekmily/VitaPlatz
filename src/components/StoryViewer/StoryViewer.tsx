/**
 * PURPOSE:
 * Kullanıcıların hikayelerini (Stories) tam ekran olarak görüntülemelerini sağlayan bileşen.
 * 
 * WHY:
 * Instagram benzeri bir hikaye deneyimi sunarak, kullanıcıların kısa süreli içerikleri
 * sırayla izlemesine, beğenmesine ve yanıtlamasına olanak tanır.
 * 
 * HOW:
 * - `initialUser` ve `allStoriesUsers` propları ile hangi kullanıcının hikayesinden başlanacağını ve sıradaki kullanıcıları belirler.
 * - `setInterval` kullanarak her hikaye için bir ilerleme çubuğu (progress bar) animasyonu oluşturur.
 * - Ekranın sağına/soluna tıklanarak veya süre dolduğunda bir sonraki/önceki hikayeye veya kullanıcıya geçer.
 * - `videoService` üzerinden kullanıcının branşına uygun dinamik görseller çeker.
 * 
 * CONTEXT:
 * Feed ekranındaki hikaye çubuğundan bir kullanıcıya tıklandığında açılır.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Gift, MoreVertical, Share2, Zap } from 'lucide-react';
import { Avatar, Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { cn, formatNumber } from '@/lib/utils';
import { useFeedStore } from '@/features/feed/store/useFeedStore';

interface StoryViewerProps {
  initialUser: any;
  allStoriesUsers: any[];
  onClose: () => void;
}

/**
 * PURPOSE:
 * Hikaye görüntüleyici bileşeni.
 */
export const StoryViewer: React.FC<StoryViewerProps> = ({ initialUser, allStoriesUsers, onClose }) => {
  const { showToast, setActiveSheet, getImage } = useAppContext();
  const { posts } = useFeedStore();
  const [progress, setProgress] = useState(0);
  const [currentUserIndex, setCurrentUserIndex] = useState(allStoriesUsers.findIndex(u => u.id === initialUser.id));
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [storyUrls, setStoryUrls] = useState<{id: any, type: 'video'|'image', url: string}[]>([]);

  const user = allStoriesUsers[currentUserIndex];

  useEffect(() => {
    const fetchStories = async () => {
      // Get real custom created stories from feed for this user
      import('@/services/api/repository').then(async (m) => {
          const allStories = await m.DataRepository.getStories();
          const userStories = allStories.filter((p: any) => p.authorId === user.id && p.media);
          
          if (userStories.length > 0) {
              setStoryUrls(userStories.map((p: any, i: number) => ({
                  id: p.id || i,
                  type: p.mediaType === 'video' ? 'video' : 'image',
                  url: p.media!
              })));
              return;
          }
          
          // Fallback to random images as mock data
          const urls = await Promise.all([
            getImage(`${user.branch} action`),
            Math.random() > 0.5 ? 'https://www.w3schools.com/html/mov_bbb.mp4' : getImage(`${user.branch} stadium`),
            getImage(`${user.branch} training`)
          ]);
          const validUrls = urls.filter((url): url is string => url !== null);
          setStoryUrls(validUrls.map((url, i) => ({ id: i, type: url.includes('.mp4') ? 'video' : 'image', url })));
      });
    };
    fetchStories();
  }, [user.id, user.branch, getImage]);

  const stories = storyUrls.length > 0 
    ? storyUrls
    : [
        { id: 1, type: 'image' as const, url: `https://picsum.photos/seed/${user.username}1/1080/1920` },
        { id: 2, type: 'video' as const, url: `https://www.w3schools.com/html/mov_bbb.mp4` },
        { id: 3, type: 'image' as const, url: `https://picsum.photos/seed/${user.username}3/1080/1920` },
      ];

  const duration = 5000; // 5 seconds per story

  useEffect(() => {
    const interval = 50;
    const increment = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          if (currentStoryIndex < stories.length - 1) {
            setCurrentStoryIndex(prevIndex => prevIndex + 1);
            return 0;
          } else {
            // Move to next user
            if (currentUserIndex < allStoriesUsers.length - 1) {
              setCurrentUserIndex(prevUserIndex => prevUserIndex + 1);
              setCurrentStoryIndex(0);
              return 0;
            } else {
              onClose();
              return 100;
            }
          }
        }
        return prev + increment;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentStoryIndex, currentUserIndex, stories.length, allStoriesUsers.length, onClose]);

  const handleNext = () => {
    if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1);
      setProgress(0);
    } else {
      // Move to next user
      if (currentUserIndex < allStoriesUsers.length - 1) {
        setCurrentUserIndex(prevUserIndex => prevUserIndex + 1);
        setCurrentStoryIndex(0);
        setProgress(0);
      } else {
        onClose();
      }
    }
  };

  const handlePrev = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1);
      setProgress(0);
    } else {
      // Move to previous user
      if (currentUserIndex > 0) {
        setCurrentUserIndex(prevUserIndex => prevUserIndex - 1);
        setCurrentStoryIndex(0); // Should ideally be last story of previous user
        setProgress(0);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay !p-0"
      data-swipe-ignore="true"
    >
      <div className="relative w-full h-full bg-black/40 backdrop-blur-3xl overflow-hidden">
        {/* Progress Bars */}
        <div className="absolute top-4 left-4 right-4 z-50 flex gap-1">
          {stories.map((_, index) => (
            <div key={index} className="story-progress-bar">
              <div 
                className="story-progress-fill"
                style={{ 
                  width: index === currentStoryIndex ? `${progress}%` : index < currentStoryIndex ? '100%' : '0%' 
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-4 right-4 z-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 cut-corner p-[1px] bg-white/20">
              <div className="w-full h-full cut-corner overflow-hidden">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-white/10 flex items-center justify-center text-xs text-white/40">👤</div>
                )}
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2 tracking-tight">
                {user.username}
                {user.isLive && (
                  <div className="flex items-center gap-1">
                    <span className="bg-red-600 text-[8px] font-black px-1.5 py-0.5 rounded-sm shadow-lg live-pulse">LIVE</span>
                    <span className="bg-black/50 text-[8px] font-bold px-1.5 py-0.5 rounded-sm text-white backdrop-blur-sm">
                      {formatNumber(user.viewerCount || 0)}
                    </span>
                  </div>
                )}
              </div>
              <div className="text-[10px] text-white/60 font-medium flex items-center gap-1">
                2h ago • <span className="bg-white/10 px-1 rounded-sm text-white">
                  {user.branch === 'Football' ? '⚽' : user.branch === 'Basketball' ? '🏀' : user.branch === 'Tennis' ? '🎾' : user.branch === 'Swimming' ? '🏊' : user.branch === 'Running' ? '🏃' : user.branch === 'MMA' ? '🥊' : user.branch === 'Volleyball' ? '🏐' : '🏅'} {user.branch}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors text-white">
              <MoreVertical size={20} />
            </button>
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors text-white">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
          {/* Main Media */}
          {stories[currentStoryIndex].url ? (
            stories[currentStoryIndex].type === 'video' ? (
              <video 
                src={stories[currentStoryIndex].url as string}
                autoPlay 
                muted 
                loop
                className="w-full h-full object-cover relative z-10" 
              />
            ) : (
              <img 
                src={stories[currentStoryIndex].url as string} 
                alt="Story" 
                className="w-full h-full object-cover relative z-10"
                referrerPolicy="no-referrer"
              />
            )
          ) : (
            <div className="w-full h-full bg-black/80 flex items-center justify-center text-white/20">
              <Zap size={48} className="animate-pulse" />
            </div>
          )}
          
          {/* AI Scout Data Overlay */}
          <div className="absolute top-24 left-4 z-30 bg-black/40 backdrop-blur-md p-3 cut-corner-sm border border-white/10 text-white">
            <div className="text-[10px] font-bold uppercase tracking-widest text-lime-primary">AI Scout Analizi</div>
            <div className="text-xs font-medium">Hız: 32 km/s</div>
            <div className="text-xs font-medium">Nabız: 160 BPM</div>
          </div>

          {/* Navigation Areas */}
          <div className="absolute inset-0 flex z-20">
            <div className="flex-1 cursor-pointer" onClick={handlePrev} />
            <div className="flex-1 cursor-pointer" onClick={handleNext} />
          </div>
        </div>

        {/* Interaction Sidebar */}
        <div className="absolute right-3 bottom-32 z-[150] flex flex-col gap-5 items-center pointer-events-auto">
          {/* Like */}
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={(e) => { e.stopPropagation(); setLiked(!liked); showToast(liked ? 'Unliked' : 'Liked!'); }} 
              className={cn(
                "media-action-btn",
                liked ? "text-rose-500 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.3)] bg-rose-500/20" : "text-white hover:bg-white/20 hover:border-white/40"
              )}
            >
              <Heart size={26} fill={liked ? 'currentColor' : 'none'} className={cn(liked && "animate-pulse")} />
            </button>
            <span className="text-[10px] font-black text-white uppercase drop-shadow-md">Begeni</span>
          </div>
          
          {/* Comments */}
          <div className="flex flex-col items-center gap-1">
            <button 
              onClick={(e) => { e.stopPropagation(); setActiveSheet('comments'); }} 
              className="media-action-btn text-sky-400 hover:bg-sky-400/20 hover:border-sky-400/40"
            >
              <MessageCircle size={26} />
            </button>
            <span className="text-[10px] font-black text-white uppercase drop-shadow-md">Yorum</span>
          </div>

          {/* Share/Challenge */}
          <div className="flex flex-col items-center gap-1">
            <button 
              className="media-action-btn text-lime-primary hover:bg-lime-primary/20 hover:border-lime-primary/40"
              onClick={() => showToast('Challenge Sent! 🚀')}
            >
              <Zap size={26} fill="currentColor" />
            </button>
            <span className="text-[10px] font-black text-white uppercase drop-shadow-md">Meydan</span>
          </div>
        </div>

        {/* Footer Interaction */}
        <div className="absolute bottom-8 left-4 right-4 z-50 flex items-center gap-2">
          <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 cut-corner px-4 py-3 flex items-center gap-2">
            <input 
              className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-white/40 font-medium"
              placeholder="Mesaj gönder..."
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); showToast('Sent!'); }} className="text-lime-primary hover:scale-110 transition-transform">
              <Send size={18} />
            </button>
          </div>
          <button className="w-12 h-12 cut-corner bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all">
            <Gift size={20} className="text-yellow-500" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Badge: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'secondary'; className?: string }> = ({ children, className }) => (
  <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider", className)}>
    {children}
  </span>
);
