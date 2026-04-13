import React from 'react';
import { Skeleton } from './UI';

export const GridSkeleton: React.FC<{ items?: number; columns?: string }> = ({ 
  items = 6, 
  columns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" 
}) => {
  return (
    <div className={`grid ${columns} gap-4 p-4`}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="logo-style-card h-64 w-full flex flex-col gap-4">
          <Skeleton className="h-40 w-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
};
