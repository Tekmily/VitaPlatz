import { useEffect, useRef } from 'react';

interface SwipeInput {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number; // Minimum distance in pixels
  velocityThreshold?: number; // Minimum velocity in px/ms
  disabled?: boolean;
}

export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 50, velocityThreshold = 0.3, disabled = false }: SwipeInput) {
  const touchStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    if (disabled) return;

    const handleStart = (e: TouchEvent | MouseEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      touchStart.current = { x, y, time: Date.now() };
      isDragging.current = true;
    };

    const handleMove = (e: TouchEvent | MouseEvent) => {
      if (!isDragging.current) return;
      // Prevent default scrolling if we are swiping horizontally
      if (touchStart.current) {
        const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
        const dx = Math.abs(x - touchStart.current.x);
        const dy = Math.abs(y - touchStart.current.y);
        // If horizontal movement is greater than vertical, it's a swipe
        if (dx > dy && dx > 10) {
          // e.preventDefault(); // Can't prevent default on passive listeners easily, handled via CSS touch-action
        }
      }
    };

    const handleEnd = (e: TouchEvent | MouseEvent) => {
      if (!isDragging.current || !touchStart.current) return;
      
      const x = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
      const y = 'changedTouches' in e ? e.changedTouches[0].clientY : e.clientY;
      
      const dx = x - touchStart.current.x;
      const dy = y - touchStart.current.y;
      const dt = Date.now() - touchStart.current.time;
      
      const velocity = Math.abs(dx) / dt;

      // Check if horizontal swipe is dominant and meets thresholds
      if (Math.abs(dx) > Math.abs(dy) && (Math.abs(dx) > threshold || velocity > velocityThreshold)) {
        if (dx > 0 && onSwipeRight) {
          onSwipeRight();
        } else if (dx < 0 && onSwipeLeft) {
          onSwipeLeft();
        }
      }

      touchStart.current = null;
      isDragging.current = false;
    };

    document.addEventListener('touchstart', handleStart, { passive: true });
    document.addEventListener('touchmove', handleMove, { passive: true });
    document.addEventListener('touchend', handleEnd);
    
    document.addEventListener('mousedown', handleStart);
    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleEnd);

    return () => {
      document.removeEventListener('touchstart', handleStart);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('touchend', handleEnd);
      
      document.removeEventListener('mousedown', handleStart);
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleEnd);
    };
  }, [onSwipeLeft, onSwipeRight, threshold, velocityThreshold, disabled]);
}
