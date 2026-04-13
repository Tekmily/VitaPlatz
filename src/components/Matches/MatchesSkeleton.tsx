import React from 'react';
import { Skeleton } from '../ui/UI';

export const MatchesSkeleton: React.FC = () => {
  return (
    <div className="w-full py-4 px-4 space-y-8">
      {/* Stats Row Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>

      {/* Header Skeleton */}
      <div className="flex items-center justify-between glass cut-corner p-4">
        <Skeleton className="h-8 w-48" />
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-8 w-16" />
          ))}
        </div>
      </div>

      {/* Sport Filter Skeleton */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-8 w-20 shrink-0" />
        ))}
      </div>

      {/* Match Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <Skeleton key={i} className="h-48 w-full" />
        ))}
      </div>
    </div>
  );
};
