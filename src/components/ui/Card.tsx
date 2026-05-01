import React from 'react';
import { cn } from '@/lib/utils';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement> & { cut?: boolean }> = ({ 
  children, 
  className,
  cut = true,
  ...props
}) => (
  <div className={cn(
    'card-base overflow-hidden',
    'contain-layout contain-style',
    cut ? 'cut-corner-sm' : 'rounded-default',
    className
  )} {...props}>
    {children}
  </div>
);
