import React from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';

export const User: React.FC<{ name: string; username: string; avatar: string; size?: 'sm' | 'md'; sportEmoji?: string }> = ({
  name, username, avatar, size = 'md', sportEmoji
}) => (
  <div className="flex items-center gap-3">
    <Avatar src={avatar} size={size} sportEmoji={sportEmoji} />
    <div className="flex flex-col">
      <span className={cn("text-dynamic-dark", size === 'sm' ? 'text-xs' : 'text-sm')}>{name}</span>
      <span className={cn("text-dynamic-muted", size === 'sm' ? 'text-[10px]' : 'text-xs')}>@{username}</span>
    </div>
  </div>
);
