import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Gift, MoreVertical, Share2 } from 'lucide-react';
import { Avatar, Button } from './UI';
import { useAppContext } from '@/context/AppContext';
import { cn } from '@/lib/utils';

interface StoryViewerProps {
  initialUser: any;
  allStoriesUsers: any[];
  onClose: () => void;
}

export const StoryViewer: React.FC<StoryViewerProps> = ({ initialUser, allStoriesUsers, onClose }) => {
  const [progress, setProgress] = useState(0);
  const [currentUserIndex, setCurrentUserIndex] = useState(allStoriesUsers.findIndex(u => u.id === initialUser.id));
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const { showToast, setActiveSheet } = useAppContext();

  const user = allStoriesUsers[currentUserIndex];

  const stories = [
    { id: 1, type: 'image', url: `https://picsum.photos/seed/${user.username}1/1080/1920` },
    { id: 2, type: 'image', url: `https://picsum.photos/seed/${user.username}2/1080/1920` },
    { id: 3, type: 'image', url: `https://picsum.photos/seed/${user.username}3/1080/1920` },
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
      className="fixed inset-0 z-[200] bg-bg-primary flex items-center justify-center"
    >
      <div className="relative w-full h-full max-w-lg bg-bg-primary shadow-2xl overflow-hidden">
        {/* Progress Bars */}
        <div className="absolute top-4 left-4 right-4 z-50 flex gap-1">
          {stories.map((_, index) => (
            <div key={index} className="flex-1 h-1 bg-text-primary/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-50"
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
            <Avatar src={user.avatar} size="sm" />
            <div>
              <div className="text-sm font-bold text-text-primary flex items-center gap-2">
                {user.username}
                {user.isLive && <Badge variant="primary" className="bg-red-500 text-[8px] px-1 py-0 h-auto">LIVE</Badge>}
              </div>
              <div className="text-[10px] text-text-primary/60">2h ago</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-text-primary/10 rounded-full transition-colors text-text-primary">
              <MoreVertical size={20} />
            </button>
            <button onClick={onClose} className="p-2 hover:bg-text-primary/10 rounded-full transition-colors text-text-primary">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="w-full h-full relative">
          <img 
            src={stories[currentStoryIndex].url} 
            alt="Story" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Navigation Areas */}
          <div className="absolute inset-0 flex">
            <div className="flex-1 cursor-pointer" onClick={handlePrev} />
            <div className="flex-1 cursor-pointer" onClick={handleNext} />
          </div>
        </div>

        {/* Interaction Sidebar (Now only Like and Comment) */}
        <div className="absolute right-4 bottom-24 z-50 flex flex-col gap-6 items-center">
          <button 
            onClick={(e) => { e.stopPropagation(); setLiked(!liked); showToast(liked ? 'Unliked' : 'Liked!'); }} 
            className="flex flex-col items-center gap-1 group"
          >
            <div className={cn("p-3 rounded-full backdrop-blur-md transition-all", liked ? "bg-red-500 text-text-primary" : "bg-text-primary/10 text-text-primary group-hover:bg-text-primary/20")}>
              <Heart size={24} fill={liked ? 'currentColor' : 'none'} />
            </div>
            <span className="text-[10px] font-bold text-text-primary shadow-sm">1.2K</span>
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); setActiveSheet('comments'); }} 
            className="flex flex-col items-center gap-1 group"
          >
            <div className="p-3 bg-text-primary/10 backdrop-blur-md rounded-full text-text-primary group-hover:bg-text-primary/20 transition-all">
              <MessageCircle size={24} />
            </div>
            <span className="text-[10px] font-bold text-text-primary shadow-sm">45</span>
          </button>
        </div>

        {/* Footer Interaction */}
        <div className="absolute bottom-8 left-4 right-4 z-50 flex items-center gap-2">
          <div className="flex-1 bg-text-primary/10 backdrop-blur-md border border-text-primary/10 rounded-full px-4 py-3 flex items-center gap-2">
            <input 
              className="bg-transparent border-none outline-none text-sm w-full text-text-primary placeholder:text-text-primary/40"
              placeholder="Reply to story..."
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); showToast('Sent!'); }}>
              <Send size={18} className="text-lime-primary" />
            </button>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); setLiked(!liked); showToast(liked ? 'Unliked' : 'Liked!'); }} 
            className="p-3 bg-text-primary/10 backdrop-blur-md rounded-full text-text-primary hover:bg-text-primary/20 transition-all"
          >
            <Heart size={20} fill={liked ? 'currentColor' : 'none'} className={liked ? 'text-red-500' : ''} />
          </button>
          
          <button 
            onClick={(e) => { e.stopPropagation(); setActiveSheet('comments'); }} 
            className="p-3 bg-text-primary/10 backdrop-blur-md rounded-full text-text-primary hover:bg-text-primary/20 transition-all"
          >
            <MessageCircle size={20} />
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
