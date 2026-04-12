import React from 'react';
import { Skeleton } from '../ui/Skeleton';

export const PostSkeleton: React.FC = () => {
  return (
    <div className="logo-style-card !p-4 space-y-4 mb-6">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="space-y-1">
          <Skeleton className="w-32 h-3" />
          <Skeleton className="w-20 h-2" />
        </div>
      </div>
      <Skeleton className="w-full h-4" />
      <Skeleton className="w-full aspect-video rounded-xl" />
      <div className="flex gap-4">
        <Skeleton className="w-12 h-6" />
        <Skeleton className="w-12 h-6" />
      </div>
    </div>
  );
};
