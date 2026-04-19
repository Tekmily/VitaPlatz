import React, { useState } from 'react';
import { Play, Activity } from 'lucide-react';
import { MediaPlayer } from '../MediaPlayer/MediaPlayer';
import { Post } from '@/types';
import { cn, formatNumber, isVideoUrl } from '@/lib/utils';
import { useAppContext } from '@/context/AppContext';

interface MediaRendererProps {
  post: Post;
  accentColor: string;
}

export const MediaRenderer: React.FC<MediaRendererProps> = ({ post, accentColor }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { setStartReelId, setActiveTab } = useAppContext();

  if (!post.media) return null;

  // Handle Reels link
  if (post.type === 'reel') {
    return (
      <div 
        className="relative aspect-[9/16] md:aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-black/40 cursor-pointer group shadow-xl border border-white/5"
        onClick={() => {
          setStartReelId(post.id);
          setActiveTab(2);
        }}
      >
        <img 
          src={post.media.replace('.mp4', '.jpg')} // Fallback approach
          alt="Reel Kapak Görseli" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80';
          }}
        />
        
        {/* Play Icon Layer */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-all duration-300">
            <Play size={28} className="ml-1 text-white group-hover:text-lime-primary transition-colors duration-300" fill="currentColor" />
          </div>
        </div>

        {/* View Count Overlay */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-1.5 z-20 shadow-lg">
          <Activity size={12} style={{ color: accentColor }} className="animate-pulse" />
          <span className="text-[10px] font-black text-white leading-none mt-0.5">{formatNumber(post.views || 0)}</span>
        </div>
      </div>
    );
  }

  // Handle longVideo and regular videos
  if (post.type === 'longVideo' || isVideoUrl(post.media)) {
    if (!isPlaying) {
      return (
        <div 
          className={cn(
            "relative overflow-hidden rounded-2xl bg-black/40 cursor-pointer group shadow-xl border border-white/5",
            post.type === 'longVideo' ? "aspect-video" : "aspect-video"
          )}
          onClick={() => setIsPlaying(true)}
        >
          <img 
            src={post.media.replace('.mp4', '.jpg')} // Thumbnail fallback
            alt="Video Kapak Görseli" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1518605368461-1e1252220a4c?auto=format&fit=crop&w=800&q=80';
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)]">
              <Play size={24} className="ml-1 text-white" fill="currentColor" />
            </div>
          </div>
          {post.type === 'longVideo' && (
             <div className="absolute bottom-3 left-3 bg-black/60 px-2 py-1 rounded text-[10px] font-bold text-white z-20">UZUN VİDEO</div>
          )}
        </div>
      );
    }
    return <MediaPlayer url={post.media} autoPlay={true} />;
  }

  // Handle Photos
  return (
    <div className="relative aspect-video overflow-hidden logo-style-item !p-0 !border-none">
      <img 
        src={post.media} 
        alt="post media" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
        loading="lazy"
      />
      <div className="absolute top-3 right-3 logo-style-overlay px-2 py-1 z-10 gap-1.5">
        <Activity size={12} style={{ color: accentColor }} />
        <span className="text-[10px] font-black text-white">{formatNumber(post.views || 0)}</span>
      </div>
    </div>
  );
};
