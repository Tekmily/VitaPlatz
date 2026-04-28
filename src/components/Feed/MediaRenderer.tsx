import React, { useState, useEffect } from 'react';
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
  const [inView, setInView] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { setStartReelId, setActiveTab } = useAppContext();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.6 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  if (!post.media) return null;

  // Handle Reels link
  if (post.type === 'reel') {
    if (inView) {
      return (
        <div 
          ref={containerRef} 
          className="relative aspect-[9/16] md:aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-xl border border-white/5 cursor-pointer"
          onClick={() => {
            setStartReelId(post.id);
            setActiveTab(2);
          }}
        >
          <MediaPlayer 
            url={post.media} 
            autoPlay={true} 
            muted={true} 
            loop={true} 
            className="w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full z-20 shadow-lg">
             <span className="text-[10px] font-black text-white leading-none mt-0.5">{formatNumber(post.views || 0)} izlenme</span>
          </div>
        </div>
      );
    }
    return (
      <div 
        ref={containerRef}
        className="relative aspect-[9/16] md:aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-black/40 cursor-pointer group shadow-xl border border-white/5"
        onClick={() => {
          setStartReelId(post.id);
          setActiveTab(2);
        }}
      >
        <img 
          src={post.media.replace('.mp4', '.jpg')}
          alt="Reel Kapak Görseli" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <Play size={28} className="ml-1 text-white group-hover:text-lime-primary transition-colors duration-300" fill="currentColor" />
          </div>
        </div>
      </div>
    );
  }

  // Handle longVideo and regular videos
  if (post.type === 'longVideo' || isVideoUrl(post.media)) {
    if (inView) {
      return (
        <div ref={containerRef} className={cn("relative overflow-hidden rounded-2xl bg-black/40 cursor-[auto] group shadow-xl border border-white/5", post.type === 'longVideo' ? "aspect-video" : "aspect-video")}>
          <MediaPlayer url={post.media} autoPlay={true} muted={true} loop={true} />
        </div>
      );
    }
    return (
        <div 
          ref={containerRef}
          className={cn(
            "relative overflow-hidden rounded-2xl bg-black/40 cursor-pointer group shadow-xl border border-white/5",
            post.type === 'longVideo' ? "aspect-video" : "aspect-video"
          )}
          onClick={() => setInView(true)}
        >
          <video 
            src={`${post.media}#t=0.1`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            muted
            playsInline
            preload="metadata"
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
