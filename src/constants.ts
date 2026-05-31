// © Yusuf Tekmil - All Rights Reserved
/**
 * PURPOSE:
 * Uygulama genelinde değişmeyen sabit verileri (constants) barındırır.
 * 
 * WHY:
 * Spor branşları, tema renkleri gibi statik verilerin tek bir merkezden yönetilmesini sağlar.
 * Bu sayede kod tekrarı önlenir ve bir değişiklik gerektiğinde sadece bu dosya güncellenir.
 * 
 * CONTEXT:
 * Formlar, filtreleme menüleri, tema ayarları gibi bileşenlerde import edilerek kullanılır.
 */

/**
 * PURPOSE:
 * Uygulamada desteklenen tüm spor branşlarının detaylı bilgilerini tutar.
 * 
 * WHY:
 * Kullanıcı profilinde branş seçerken, maç oluştururken veya arama yaparken
 * branşın adını, emojisini ve temsil eden görselini göstermek için kullanılır.
 */
export const SPORTS_DATA = [
  { id: 'Football', name: 'Futbol', emoji: '⚽', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80' },
  { id: 'Motorsport', name: 'Formula 1 / Motorsport', emoji: '🏎️', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80' },
  { id: 'Basketball', name: 'Basketbol', emoji: '🏀', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80' },
  { id: 'Handball', name: 'Handball', emoji: '🤾', image: 'https://images.unsplash.com/photo-1587376757601-52f129a0fc40?auto=format&fit=crop&w=800&q=80' },
  { id: 'Tennis', name: 'Tenis', emoji: '🎾', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80' },
  { id: 'Cycling', name: 'Bisiklet', emoji: '🚴', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80' },
  { id: 'WinterSports', name: 'Kış sporları', emoji: '⛷️', image: 'https://images.unsplash.com/photo-1551524581-8200839eab1a?auto=format&fit=crop&w=800&q=80' },
  { id: 'Fitness', name: 'Fitness / Gym', emoji: '🏋️', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80' },
  { id: 'IceHockey', name: 'Buz Hokeyi', emoji: '🏒', image: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80' },
  { id: 'Volleyball', name: 'Voleybol', emoji: '🏐', image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80' },
  { id: 'Badminton', name: 'Badminton', emoji: '🏸', image: 'https://images.unsplash.com/photo-1626225967045-2c76b2faf6cf?auto=format&fit=crop&w=800&q=80' },
  { id: 'MMA', name: 'MMA / Combat', emoji: '🥊', image: 'https://images.unsplash.com/photo-1552072027-2bc38cd0065c?auto=format&fit=crop&w=800&q=80' },
];

export const SPORT_MAPPING: Record<string, string> = {
  'Football': 'Football',
  'Halı Saha': 'Football',
  'Futbol': 'Football',
  'Basketball': 'Basketball',
  'Basketbol': 'Basketball',
  'Volleyball': 'Volleyball',
  'Voleybol': 'Volleyball',
  'Tennis': 'Tennis',
  'Tenis': 'Tennis',
  'Padel': 'Tennis',
  'Badminton': 'Badminton',
  'MMA': 'MMA',
  'Boxing': 'Fitness',
  'Fitness': 'Fitness',
  'Gym': 'Fitness',
  'Motorsport': 'Motorsport',
  'Handball': 'Handball',
};



import { PresenceStatus } from './types';

/**
 * PURPOSE:
 * Kullanıcının seçebileceği tema vurgu renklerini (Accent Colors) tanımlar.
 * 
 * WHY:
 * Ayarlar menüsünde kullanıcıya renk seçenekleri sunmak ve seçilen rengi
 * CSS değişkenlerine (CSS variables) dönüştürmek için kullanılır.
 */
export const THEME_COLORS = [
  { name: 'Elit Altın 👑', color: '#D4AF37' },
  { name: 'Kraliyet Platin 💎', color: '#E5E7EB' },
  { name: 'Lime', color: '#5ca815' },
  { name: 'Blue', color: '#3b82f6' },
  { name: 'Red', color: '#ef4444' },
  { name: 'Yellow', color: '#eab308' },
  { name: 'Pink', color: '#ec4899' },
  { name: 'Purple', color: '#8b5cf6' },
  { name: 'Orange', color: '#f97316' },
  { name: 'Cyan', color: '#06b6d4' },
  { name: 'Emerald', color: '#10b981' },
  { name: 'Indigo', color: '#6366f1' }
];

export const PRESENCE_CONFIG: Record<PresenceStatus, { label: string; emoji: string; color: string; animationClass: string }> = {
  'online': { label: 'Çevrimiçi', emoji: '', color: '#10b981', animationClass: 'presence-pulse' },
  'offline': { label: 'Dinleniyor', emoji: '💤', color: '#6b7280', animationClass: '' },
  'busy': { label: 'Meşgul', emoji: '', color: '#ef4444', animationClass: '' },
  'dnd': { label: 'Rahatsız Etmeyin', emoji: '⛔', color: '#dc2626', animationClass: '' },
  'in-match': { label: 'Maçta', emoji: '⚽', color: '#f59e0b', animationClass: 'presence-bounce' },
  'watching-reels': { label: 'Reels İzliyor', emoji: '📱', color: '#8b5cf6', animationClass: 'presence-pulse' },
  'training': { label: 'Antrenmanda', emoji: '🏋️', color: '#3b82f6', animationClass: 'presence-pulse' },
  'traveling': { label: 'Seyahatte', emoji: '✈️', color: '#06b6d4', animationClass: '' },
  'looking-for-match': { label: 'Maç Arıyor', emoji: '🔍', color: '#5ca815', animationClass: 'presence-pulse' }
};

export const STRUCTURED_TAGS = [
  "Fair-Play",
  "Dakik",
  "Yetenekli",
  "Lider",
  "Takım Oyuncusu",
  "Centilmen",
  "Hızlı",
  "Teknik",
  "Güçlü",
  "Dayanıklı",
  "Stratejist",
  "Gelişime Açık"
];
