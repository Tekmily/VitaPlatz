// © Yusuf Tekmil - All Rights Reserved
/**
 * PURPOSE:
 * Uygulama genelinde kullanılan yardımcı (utility) fonksiyonları barındırır.
 * 
 * WHY:
 * Kod tekrarını önlemek ve ortak işlemleri (formatlama, class birleştirme vb.)
 * merkezi bir yerden yönetmek için gereklidir.
 * 
 * CONTEXT:
 * Tüm bileşenler ve servisler tarafından import edilerek kullanılabilir.
 */
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * PURPOSE:
 * Tailwind CSS sınıflarını güvenli bir şekilde birleştirir.
 * 
 * HOW:
 * `clsx` ile koşullu sınıfları değerlendirir, `twMerge` ile çakışan Tailwind sınıflarını ezer.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * PURPOSE:
 * Sayısal değerleri para birimi formatına dönüştürür.
 */
export const formatCurrency = (amount: number, currency: string = 'EUR') => {
  return new Intl.NumberFormat('en-DE', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

/**
 * PURPOSE:
 * Büyük sayıları okunabilir formata (K, M, B) dönüştürür.
 * Örn: 1500 -> 1.5K
 */
export const formatNumber = (num: number) => {
  if (num === undefined || num === null) return '0';
  if (num >= 1000000000) {
    const formatted = (num / 1000000000).toFixed(1);
    return formatted.endsWith('.0') ? formatted.slice(0, -2) + 'B' : formatted + 'B';
  }
  if (num >= 1000000) {
    const formatted = (num / 1000000).toFixed(1);
    return formatted.endsWith('.0') ? formatted.slice(0, -2) + 'M' : formatted + 'M';
  }
  if (num >= 1000) {
    const formatted = (num / 1000).toFixed(1);
    return formatted.endsWith('.0') ? formatted.slice(0, -2) + 'K' : formatted + 'K';
  }
  return num.toString();
};

/**
 * PURPOSE:
 * Verilen URL'in bir video kaynağı olup olmadığını kontrol eder.
 * 
 * HOW:
 * Dosya uzantılarına (.mp4, .webm vb.) ve bilinen sağlayıcı domainlerine bakar.
 */
export const isVideoUrl = (url: string) => {
  if (!url) return false;
  // Handle blob URLs (user local uploads)
  if (url.startsWith('blob:')) return true;
  
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov'];
  const isVideoExt = videoExtensions.some(ext => url.toLowerCase().includes(ext));
  const isVideoProvider = url.includes('pexels.com/video') || url.includes('pixabay.com/get') || url.includes('mixkit.co/videos') || url.includes('player.vimeo.com') || url.includes('youtube.com/embed');
  return isVideoExt || isVideoProvider;
};
