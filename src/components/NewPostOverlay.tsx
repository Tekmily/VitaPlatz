import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Image, Video, BarChart2, MapPin, Send } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button, Avatar } from './ui/UI';

export const NewPostOverlay: React.FC = () => {
  const { setActiveOverlay, showToast, currentUser, t } = useAppContext();
  const [content, setContent] = useState('');

  const handlePost = () => {
    if (!content.trim()) return;
    showToast(t('message_sent'));
    setActiveOverlay('none');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-modal cut-corner w-full max-w-lg overflow-hidden"
      >
        <div className="p-4 border-b border-text-primary/10 flex items-center justify-between">
          <h2 className="text-lg font-bold">Create Post</h2>
          <button 
            onClick={() => setActiveOverlay('none')}
            className="w-8 h-8 bg-text-primary/5 hover:bg-text-primary/10 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex gap-4">
            <Avatar src={currentUser.avatar} size="md" />
            <textarea
              autoFocus
              placeholder="What's happening in your sport world?"
              className="flex-1 bg-transparent border-none outline-none resize-none text-lg text-text-primary placeholder:text-text-primary/20 h-32"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            <Button variant="secondary" size="sm" className="gap-2 shrink-0">
              <Image size={16} /> Photo
            </Button>
            <Button variant="secondary" size="sm" className="gap-2 shrink-0">
              <Video size={16} /> Video
            </Button>
            <Button variant="secondary" size="sm" className="gap-2 shrink-0">
              <BarChart2 size={16} /> Poll
            </Button>
            <Button variant="secondary" size="sm" className="gap-2 shrink-0">
              <MapPin size={16} /> Location
            </Button>
          </div>

          <div className="pt-4 border-t border-text-primary/10 flex justify-end">
            <Button 
              className="px-8 gap-2" 
              disabled={!content.trim()}
              onClick={handlePost}
            >
              Post <Send size={16} />
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
