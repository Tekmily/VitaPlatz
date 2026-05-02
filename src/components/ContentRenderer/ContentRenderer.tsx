import React from 'react';
import { motion } from 'motion/react';
import { Avatar } from '../ui/UI';
import { ContentItem } from '@/types';
import { Heart, MessageCircle, Share2, Play } from 'lucide-react';
import { cn, formatNumber } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

// The centralized ContentRenderer
export const ContentRenderer: React.FC<{ item: ContentItem; onClick?: () => void; accentColor: string }> = ({ item, onClick, accentColor }) => {
  const { likePost, currentUser, users } = useAppContext();
  const author = users?.find(u => u.id === item.authorId) || users?.[0] || { id: item.authorId, name: 'User', avatar: '' };
  const isLiked = item.likedBy.includes(currentUser?.id || '');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="bg-bg-card rounded-2xl overflow-hidden shadow-sm border border-text-primary/10 transition-all hover:shadow-lg hover:border-lime-primary/30"
      onClick={onClick}
    >
      {/* Centralized MediaRenderer usage within ContentRenderer */}
      <CentralMediaRenderer item={item} />
      
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar src={author.avatar} size="sm" />
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-text-primary truncate">{author.name}</h4>
            <span className="text-xs text-text-primary/60">{new Date(item.timestamp).toLocaleString()}</span>
          </div>
        </div>

        <p className="text-sm text-text-primary/90 leading-relaxed mb-4 line-clamp-3">
          {item.content}
        </p>

        {item.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {item.hashtags.map(tag => (
              <span key={tag} className="text-[11px] font-bold text-lime-primary">#{tag}</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-text-primary/10">
          <button 
            onClick={(e) => { e.stopPropagation(); likePost(item.id); }}
            className={cn("flex items-center gap-1.5 transition-colors", isLiked ? "text-red-500" : "text-text-primary/60 hover:text-red-500")}
          >
            <Heart size={16} className={cn(isLiked && "fill-current")} />
            <span className="text-xs font-bold">{formatNumber(item.likes)}</span>
          </button>
          <button className="flex items-center gap-1.5 text-text-primary/60 hover:text-lime-primary transition-colors">
            <MessageCircle size={16} />
            <span className="text-xs font-bold">{formatNumber(item.comments)}</span>
          </button>
          <button className="flex items-center gap-1.5 text-text-primary/60 hover:text-lime-primary transition-colors">
            <Share2 size={16} />
            <span className="text-xs font-bold">{formatNumber(item.shares)}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const CentralMediaRenderer: React.FC<{ item: ContentItem }> = ({ item }) => {
  if (!item.mediaType) return null;

  return (
    <div className="relative w-full aspect-video bg-black/5 flex items-center justify-center overflow-hidden">
      {item.mediaType === 'video' ? (
        <>
          {item.thumbnailUrl || item.media ? (
             <img src={item.thumbnailUrl || item.media} alt={item.content} className="w-full h-full object-cover" />
          ) : (
             <Play className="opacity-20 w-16 h-16 text-text-primary" />
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
             <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
               <Play className="fill-white text-white" size={24} />
             </div>
          </div>
        </>
      ) : (
        <img src={item.media} alt={item.content} className="w-full h-full object-cover" />
      )}
    </div>
  );
};
