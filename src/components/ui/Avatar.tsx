import React from 'react';
import { cn } from '@/lib/utils';
import { PresenceStatus } from '@/types';
import { PRESENCE_CONFIG } from '@/utils/constants';

export const Avatar: React.FC<{ 
  src: string; 
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; 
  isLive?: boolean; 
  hasStory?: boolean; 
  className?: string; 
  cut?: boolean; 
  roleEmoji?: string; 
  roleName?: string; 
  sportEmoji?: string;
  style?: React.CSSProperties; 
  presence?: PresenceStatus; 
  loading?: "lazy" | "eager";
  onClick?: (e: React.MouseEvent) => void;
}> = ({
  src, size = 'md', isLive, hasStory, className, cut = true, roleEmoji, roleName, sportEmoji, style, presence, loading = "lazy", onClick
}) => {
  const sizes = {
    xs: 'w-9 h-9',
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const presenceConfig = presence ? PRESENCE_CONFIG[presence] : null;

  return (
    <div 
      onClick={onClick}
      className={cn('relative inline-block shrink-0 bg-transparent border-none group', sizes[size], className, onClick && "cursor-pointer")} 
      style={style}
    >
      {hasStory && (
        <div className={cn("absolute inset-0 -m-1 story-ring p-[2px]", cut ? "cut-corner-sm" : "rounded-full")}>
          <div className={cn("w-full h-full bg-transparent", cut ? "cut-corner-sm" : "rounded-full")} />
        </div>
      )}
      {src ? (
        <img 
          src={src} 
          alt="avatar" 
          loading={loading}
          className={cn(
            'avatar-base bg-transparent border-none',
            cut ? 'cut-corner-sm' : 'rounded-full'
          )}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className={cn(
          'avatar-base bg-text-primary/10 flex items-center justify-center text-[10px] uppercase font-bold',
          cut ? 'cut-corner-sm' : 'rounded-full'
        )}>
          {roleEmoji || '👤'}
        </div>
      )}
      {presenceConfig && (
        <div 
          className={cn(
            "absolute -top-1 -right-1 z-20 w-4 h-4 rounded-full border-2 border-bg-primary flex items-center justify-center shadow-lg group/presence",
            presenceConfig.animationClass
          )}
          style={{ backgroundColor: presenceConfig.color }}
          title={presenceConfig.label}
        >
          {presenceConfig.emoji && (
            <span className="text-[8px] leading-none">{presenceConfig.emoji}</span>
          )}
          
          <div className="absolute top-full mb-1 right-0 opacity-0 group-hover/presence:opacity-100 transition-opacity whitespace-nowrap bg-black/90 text-white text-[10px] font-bold px-2 py-1 rounded pointer-events-none z-50">
            {presenceConfig.label}
          </div>
        </div>
      )}
      {isLive && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 bg-red-500 text-[8px] font-bold px-1 rounded live-pulse">
          LIVE
        </div>
      )}
      {(roleEmoji || sportEmoji) && !presenceConfig && (
        <div 
          className="absolute -bottom-1 -right-1 z-20 flex items-center gap-0.5"
          title={roleName}
        >
          {roleEmoji && (
            <div className="bg-bg-card border border-primary/30 w-5 h-5 rounded-full flex items-center justify-center shadow-lg transform -translate-x-1">
              <span className="text-[10px] leading-none">{roleEmoji}</span>
            </div>
          )}
          {sportEmoji && (
            <div className="bg-bg-card border border-lime-primary/30 w-5 h-5 rounded-full flex items-center justify-center shadow-lg ring-1 ring-bg-primary">
              <span className="text-[10px] leading-none">{sportEmoji}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
