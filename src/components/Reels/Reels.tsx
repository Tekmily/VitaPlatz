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

export const Reels: React.FC = () => {
  const { showToast, currentUser } = useAppContext();
  const reels = DEMO_POSTS.filter(p => p.type === 'reel');

  return (
    <div className="h-full w-full bg-black overflow-y-scroll snap-y snap-mandatory no-scrollbar">
      {reels.map((reel, index) => {
        const user = DEMO_USERS.find(u => u.id === reel.userId) || DEMO_USERS[0];
        
        return (
          <div key={reel.id} className="h-full w-full snap-start relative flex items-center justify-center">
            <div className="w-full h-full max-w-[500px] relative">
              <ReelsPlayer 
                url={reel.media || ''} 
                autoPlay={index === 0}
              />

              {/* Reels Sidebar */}
              <div className="absolute right-4 bottom-32 flex flex-col gap-6 z-30">
                <div className="flex flex-col items-center gap-1">
                  <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:text-lime-primary transition-colors">
                    <Heart size={28} />
                  </button>
                  <span className="text-[10px] font-bold text-white">{reel.likes}</span>
                </div>
                
                <div className="flex flex-col items-center gap-1">
                  <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:text-lime-primary transition-colors">
                    <MessageCircle size={28} />
                  </button>
                  <span className="text-[10px] font-bold text-white">{reel.comments}</span>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:text-lime-primary transition-colors">
                    <Share2 size={28} />
                  </button>
                  <span className="text-[10px] font-bold text-white">Paylaş</span>
                </div>

                <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:text-lime-primary transition-colors">
                  <MoreVertical size={24} />
                </button>
              </div>

              {/* Reels Bottom Info */}
              <div className="absolute bottom-6 left-6 right-20 z-30 space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar src={user.avatar} size="md" className="border-2 border-lime-primary" />
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-sm">@{user.username}</span>
                    <Button variant="primary" size="xs" className="h-7 px-3 text-[10px] font-black uppercase tracking-widest">Takip Et</Button>
                  </div>
                </div>

                <p className="text-white/90 text-sm line-clamp-2 leading-relaxed">
                  {reel.content}
                </p>

                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md w-fit px-3 py-1.5 rounded-full border border-white/5">
                  <Music size={12} className="text-lime-primary animate-spin-slow" />
                  <span className="text-[10px] font-medium text-white/80">Orijinal Ses - {user.name}</span>
                </div>
              </div>

              {/* AI Scout Badge */}
              <div className="absolute top-6 left-6 z-30">
                <div className="flex items-center gap-2 bg-lime-primary text-black px-3 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-[0_0_20px_rgba(212,255,0,0.3)]">
                  <Zap size={14} fill="black" />
                  AI Scout Highlight
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
