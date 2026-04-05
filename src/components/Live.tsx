import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Share2, Gift, ChevronLeft, Users, Send } from 'lucide-react';
import { DEMO_USERS } from '@/types';
import { Avatar, Button, Card } from './UI';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

const MOCK_MESSAGES = [
  { id: 1, user: 'Alex', text: 'Incredible skills! 🔥' },
  { id: 2, user: 'Sarah', text: 'Where is this court? 📍' },
  { id: 3, user: 'Mike', text: 'Sent a gift! 💎' },
  { id: 4, user: 'Elena', text: 'Let\'s play next week!' },
];

export const Live: React.FC = () => {
  const { setActiveSheet, showToast, setActiveTab, setActiveProfileUserId, followUser, unfollowUser, currentUser } = useAppContext();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [input, setInput] = useState('');
  const [viewers, setViewers] = useState(1240);
  const [liked, setLiked] = useState(false);

  const liveUser = DEMO_USERS[5];
  const isFollowing = currentUser.following.includes(liveUser.id);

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
    <div className="relative h-[calc(100vh-64px)] md:h-screen w-full bg-bg-primary overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=80" 
          className="w-full h-full object-cover opacity-60"
          alt="live stream"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      {/* Top Header */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
        <div className="flex items-center gap-3">
          <Button variant="glass" size="icon" className="rounded-full" onClick={() => setActiveTab(0)}>
            <ChevronLeft size={24} />
          </Button>
          <div className="flex items-center gap-2 glass p-1 pr-4 rounded-full cursor-pointer" onClick={() => setActiveProfileUserId(liveUser.id)}>
            <Avatar src={liveUser.avatar} size="sm" isLive />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold leading-none">{liveUser.name}</span>
              <span className="text-[8px] text-text-primary/60">Elite MMA Training</span>
            </div>
            <Button 
              variant="primary" 
              size="sm" 
              className={cn("h-6 px-3 text-[8px] ml-2", isFollowing ? "bg-red-500 hover:bg-red-600 border-none" : "")} 
              onClick={handleFollow}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="glass px-3 py-1 rounded-full flex items-center gap-2">
            <Users size={14} className="text-text-primary/60" />
            <span className="text-xs font-bold">{viewers.toLocaleString()}</span>
          </div>
          <div className="bg-red-500 px-3 py-1 rounded-full text-[10px] font-bold live-pulse">
            LIVE
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="absolute bottom-24 left-4 right-20 max-h-64 overflow-y-auto no-scrollbar flex flex-col gap-2 z-20">
        <AnimatePresence initial={false}>
          {messages.slice(-7).map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-2"
            >
              <div className="glass px-3 py-1.5 rounded-2xl max-w-full">
                <span className="text-[10px] font-bold text-lime-primary mr-2">{msg.user}</span>
                <span className="text-xs text-text-primary/90">{msg.text}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Bottom Actions */}
      <div className="absolute bottom-6 left-4 right-4 flex items-center gap-3 z-20">
        <div className="flex-1 flex items-center glass rounded-full px-4 py-2">
          <input 
            type="text" 
            placeholder="Say something..." 
            className="bg-transparent border-none outline-none text-sm w-full text-text-primary placeholder:text-text-primary/40"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend} className="text-lime-primary">
            <Send size={18} />
          </button>
        </div>
        
        <Button 
          variant="glass" 
          size="icon" 
          className={cn("rounded-full shrink-0 transition-colors", liked && "text-red-500")}
          onClick={() => {
            setLiked(true);
            showToast('Beğenildi!');
            setTimeout(() => setLiked(false), 1000);
          }}
        >
          <Heart size={22} fill={liked ? "currentColor" : "none"} />
        </Button>
        <Button variant="glass" size="icon" className="rounded-full shrink-0" onClick={() => setActiveSheet('gift')}>
          <Gift size={22} className="text-yellow-400" />
        </Button>
        <Button variant="glass" size="icon" className="rounded-full shrink-0" onClick={() => setActiveSheet('share')}>
          <Share2 size={22} />
        </Button>
      </div>
    </div>
  );
};
