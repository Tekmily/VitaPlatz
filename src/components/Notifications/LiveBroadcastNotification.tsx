import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, X, ExternalLink, Users } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button } from '../ui/UI';
import { useUIStore } from '@/store/useUIStore';

export const LiveBroadcastNotification: React.FC = () => {
  const { users, accentColor, currentUser } = useAppContext();
  const { setActiveTab, setActiveLiveStreamUserId } = useUIStore();
  const [liveStream, setLiveStream] = useState<any>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimer: NodeJS.Timeout;
    
    const showTimer = setTimeout(() => {
      // Find streamers that the current user is following
      const followedUserIds = currentUser?.following || [];
      const streamers = users.filter((u: any) => followedUserIds.includes(u.id));
      
      // Fallback for demonstration if no followed users exist just explicitly to show the feature behavior 
      // based on typical app logic, but the prompt says "takip ettikleri sayet canli yayin baslatmisa".
      const availableStreamers = streamers.length > 0 ? streamers : [];
      
      if (availableStreamers.length > 0) {
        const streamer = availableStreamers[Math.floor(Math.random() * availableStreamers.length)];
        setLiveStream({
          id: streamer.id,
          user: streamer,
          title: 'Masterclass: Perfect Free Kicks ⚽',
          viewers: '2.4K'
        });
        setVisible(true);
        
        // Auto hide after 10 seconds
        hideTimer = setTimeout(() => {
          setVisible(false);
        }, 10000);
      }
    }, 15000); // Check 15 seconds after app load

    return () => {
      clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [users, currentUser]);

  if (!liveStream) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.8 }}
          className="fixed bottom-24 right-4 md:right-8 z-[100] w-[calc(100%-2rem)] md:w-80"
        >
          <div className="card-base p-4 bg-black/60 backdrop-blur-3xl border-lime-primary/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative group">
            {/* Animated Glow */}
            <div 
              className="absolute inset-0 opacity-10 blur-3xl rounded-full" 
              style={{ background: `radial-gradient(circle at center, ${accentColor}, transparent)` }} 
            />
            
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-red-500 absolute -top-0.5 -right-0.5 animate-pulse z-10" />
                  <Avatar src={liveStream.user.avatar} size="sm" isLive />
                </div>
                <div>
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-lime-primary mb-1">CANLI YAYIN BAŞLADI</h4>
                   <p className="text-xs font-bold leading-tight">{liveStream.user.name}</p>
                </div>
              </div>
              <button 
                onClick={() => setVisible(false)}
                className="w-6 h-6 flex items-center justify-center text-white/20 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/5 relative z-10">
              <p className="text-[11px] font-medium italic opacity-80 mb-2 line-clamp-1">"{liveStream.title}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 opacity-40">
                  <Users size={10} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{liveStream.viewers} İZLEYİCİ</span>
                </div>
                <Button 
                  size="xs" 
                  className="bg-lime-primary text-black font-black italic text-[9px] uppercase tracking-tighter"
                  onClick={() => {
                    setActiveLiveStreamUserId(liveStream.user.id);
                    setActiveTab('live'); // Go to Live tab
                    setVisible(false);
                  }}
                >
                  KATIL <ExternalLink size={10} className="ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
