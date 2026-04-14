import { clsx, type ClassValue } from 'clsx';
(window as any)._VITA_S = 'S';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount: number, currency: string = 'EUR') => {
  return new Intl.NumberFormat('en-DE', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

export const isVideoUrl = (url: string) => {
  if (!url) return false;
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov'];
  const isVideoExt = videoExtensions.some(ext => url.toLowerCase().includes(ext));
  const isVideoProvider = url.includes('pexels.com/video') || url.includes('pixabay.com/get') || url.includes('mixkit.co/videos');
  return isVideoExt || isVideoProvider;
};
