import React from 'react';
import { Activity } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { formatNumber } from '@/lib/utils';
import { Post } from '@/types';

interface ProfilePostsProps {
  posts: Post[];
  accentColor: string;
  onPostClick?: (postId: string) => void;
}

export const ProfilePosts: React.FC<ProfilePostsProps> = ({ posts, accentColor, onPostClick }) => {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-1">
      {posts.map(post => (
        <div 
          key={post.id} 
          className="aspect-square bg-text-primary/5 flex items-center justify-center text-text-primary/20 relative overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-[1.5] active:z-50 active:shadow-2xl cut-corner cursor-pointer origin-center"
          onClick={() => onPostClick?.(post.id)}
        >
          {post.media ? (
            <img 
              src={post.media} 
              className="w-full h-full object-cover" 
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="text-[8px] p-1 text-center">{post.content.substring(0, 20)}</span>
          )}
          
          {/* View Count Overlay */}
          <div className="absolute top-1 right-1 logo-style-overlay px-1.5 py-0.5 gap-1">
            <Activity size={8} style={{ color: accentColor }} />
            <span className="text-[8px] font-black text-white">{formatNumber(post.views || 0)}</span>
          </div>
        </div>
      ))}
      {posts.length === 0 && (
        <div className="col-span-full py-20 text-center text-text-primary/20 italic">
          Henüz içerik bulunmuyor.
        </div>
      )}
    </div>
  );
};
