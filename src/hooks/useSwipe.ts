/**
 * PURPOSE:
 * Dokunmatik ekranlarda ve fare ile kaydırma (swipe) hareketlerini algılayan özel bir React Hook'udur.
 * 
 * WHY:
 * Mobil cihazlarda veya dokunmatik arayüzlerde kullanıcıların sağa/sola kaydırma
 * hareketleriyle etkileşime girmesini (örn. menü açma, sayfa değiştirme) sağlamak için gereklidir.
 * 
 * HOW:
 * - `touchstart`, `touchmove`, `touchend` (ve fare karşılıkları) event'lerini dinler.
 * - Başlangıç ve bitiş koordinatları arasındaki farkı (dx, dy) ve hızı (velocity) hesaplar.
 * - Belirlenen eşik değerleri (threshold) aşılırsa `onSwipeLeft` veya `onSwipeRight` fonksiyonlarını tetikler.
 * - Yatay olarak kaydırılabilir (scrollable) iç elementlerde swipe işlemini iptal eder.
 * 
 * CONTEXT:
 * Genellikle ana sayfa akışında veya modal/drawer bileşenlerinde kullanılır.
 */
import { useEffect, useRef } from 'react';

interface SwipeInput {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number; // Minimum distance in pixels
  velocityThreshold?: number; // Minimum velocity in px/ms
  disabled?: boolean;
}

export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 50, velocityThreshold = 0.3, disabled = false }: SwipeInput) {
  // Kaydırma hareketinin başlangıç verilerini tutar (koordinat, zaman, elementin durumu)
  const touchStart = useRef<{ x: number; y: number; time: number; isCaptured: boolean } | null>(null);
  // Sürükleme işleminin devam edip etmediğini takip eder
  const isDragging = useRef(false);

  useEffect(() => {
    if (disabled) return;

    /**
     * PURPOSE:
     * Tıklanan elementin yatay olarak kaydırılabilir (scrollable) olup olmadığını kontrol eder.
     * 
     * WHY:
     * Eğer kullanıcı yatay kaydırılabilir bir liste (örn. hikayeler) üzerinde kaydırma yapıyorsa,
     * ana sayfanın swipe event'ini tetiklememek gerekir.
     */
    const isHorizontalScrollable = (el: HTMLElement | null): boolean => {
      if (!el || el === document.body || el === document.documentElement) return false;
      
      if (el.hasAttribute && el.hasAttribute('data-swipe-ignore')) return true;
      
      try {
        const style = window.getComputedStyle(el);
        const overflowX = style.getPropertyValue('overflow-x');
        const isScrollable = overflowX === 'auto' || overflowX === 'scroll';
        const canScroll = el.scrollWidth > el.clientWidth;
        
        if (isScrollable && canScroll) return true;
      } catch (e) {
        // Ignore errors for SVG elements etc.
      }
      return isHorizontalScrollable(el.parentElement);
    };

    const handleStart = (e: TouchEvent | MouseEvent) => {
      const target = e.target as HTMLElement;
      const isCaptured = isHorizontalScrollable(target);
      
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      touchStart.current = { x, y, time: Date.now(), isCaptured };
      isDragging.current = true;
    };

    const handleMove = (e: TouchEvent | MouseEvent) => {
      if (!isDragging.current) return;
    };

    const handleCancel = () => {
      touchStart.current = null;
      isDragging.current = false;
    };

    const handleEnd = (e: TouchEvent | MouseEvent) => {
      if (!isDragging.current || !touchStart.current) return;
      
      // If the touch started in a horizontally scrollable area, ignore it for screen swipe
      if (touchStart.current.isCaptured) {
        touchStart.current = null;
        isDragging.current = false;
        return;
      }

      // Ignore if text is selected
      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) {
        touchStart.current = null;
        isDragging.current = false;
        return;
      }
      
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
    document.addEventListener('touchcancel', handleCancel);
    
    document.addEventListener('mousedown', handleStart);
    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseup', handleEnd);

    return () => {
      document.removeEventListener('touchstart', handleStart);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('touchend', handleEnd);
      document.removeEventListener('touchcancel', handleCancel);
      
      document.removeEventListener('mousedown', handleStart);
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleEnd);
    };
  }, [onSwipeLeft, onSwipeRight, threshold, velocityThreshold, disabled]);
}
