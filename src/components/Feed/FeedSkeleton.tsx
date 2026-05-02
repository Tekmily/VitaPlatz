import React from 'react';
import { Skeleton } from '../ui/UI';

export const FeedSkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-6 p-4">
      {/* Stories Skeleton */}
      <div className="flex gap-4 overflow-hidden pb-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2 shrink-0">
            <Skeleton className="w-16 h-16" />
            <Skeleton className="w-10 h-2" />
          </div>
        ))}
      </div>

      {/* Post Skeletons */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="logo-style-card !p-0 overflow-hidden bg-white/5 border border-white/5 rounded-[2rem]">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="w-12 h-12" variant="circle" />
              <div className="space-y-2">
                <Skeleton className="w-24 h-3" />
                <Skeleton className="w-16 h-2" />
              </div>
            </div>
            <Skeleton className="w-8 h-8" />
          </div>
          <Skeleton className="w-full aspect-video" />
          <div className="p-4 space-y-3">
            <div className="flex gap-4">
              <Skeleton className="w-6 h-6" />
              <Skeleton className="w-6 h-6" />
              <Skeleton className="w-6 h-6" />
            </div>
            <Skeleton className="w-3/4 h-3" />
            <Skeleton className="w-1/2 h-2" />
          </div>
        </div>
      ))}
    </div>
  );
};
