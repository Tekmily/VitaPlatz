import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const Skeleton: React.FC<{ className?: string; variant?: 'rect' | 'circle' | 'text' }> = ({ 
  className, 
  variant = 'rect' 
}) => {
  return (
    <div 
      className={cn(
        "skeleton-box",
        variant === 'circle' ? 'cut-corner-sm' : 'cut-corner-sm',
        variant === 'text' ? 'h-4 w-full' : '',
        className
      )}
    />
  );
};

export const GridSkeleton: React.FC<{ items?: number; columns?: string }> = ({ 
  items = 6, 
  columns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" 
}) => {
  return (
    <div className={cn("grid gap-4 p-4", columns)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="logo-style-card h-64 w-full flex flex-col gap-4">
          <Skeleton className="h-40 w-full" />
          <div className="space-y-2">
             <Skeleton className="h-4 w-[75%]" variant="text" />
             <Skeleton className="h-3 w-[50%]" variant="text" />
          </div>
        </div>
      ))}
    </div>
  );
};

export type LoaderType = 'video' | 'photo' | 'text' | 'feed' | 'map' | 'spinner' | 'reels';

export const ContentLoader: React.FC<{ type?: LoaderType; className?: string }> = ({ type = 'spinner', className }) => {
  if (type === 'video') {
    return (
      <div className={cn("flex items-center justify-center gap-2", className)}>
        <div className="video-loader-card" style={{ animationDelay: '0s' }} />
        <div className="video-loader-card" style={{ animationDelay: '0.2s', transform: 'scale(1.1)' }} />
        <div className="video-loader-card" style={{ animationDelay: '0.4s' }} />
      </div>
    );
  }

  if (type === 'photo' || type === 'map') {
    return (
      <div className={cn("w-full h-full min-h-[200px] skeleton-box flex items-center justify-center", className)}>
        <span className="text-text-primary/20 font-black tracking-widest uppercase text-xs">Yükleniyor...</span>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className={cn("w-full flex flex-col gap-2 p-2", className)}>
        <Skeleton variant="text" className="w-[80%]" />
        <Skeleton variant="text" className="w-[60%]" />
        <Skeleton variant="text" className="w-[90%]" />
      </div>
    );
  }

  if (type === 'feed' || type === 'reels') {
    return (
      <div className={cn("w-full flex flex-col gap-3", className)}>
        <div className="flex items-center gap-3 w-full">
          <Skeleton className="w-10 h-10 shrink-0" />
          <div className="flex flex-col gap-1 w-full">
            <Skeleton variant="text" className="w-[40%]" />
            <Skeleton variant="text" className="w-[20%]" />
          </div>
        </div>
        <Skeleton className="w-full aspect-[4/5]" />
      </div>
    );
  }

  return (
    <div className={cn("flex items-center justify-center gap-1", className)}>
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 h-2 bg-text-primary/40 cut-corner-sm" />
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-2 h-2 bg-text-primary/60 cut-corner-sm" />
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-2 h-2 bg-text-primary/80 cut-corner-sm" />
    </div>
  );
};
