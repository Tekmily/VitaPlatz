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
  { id: 'Basketball', name: 'Basketbol', emoji: '🏀', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80' },
  { id: 'Tennis', name: 'Tenis', emoji: '🎾', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80' },
  { id: 'Volleyball', name: 'Voleybol', emoji: '🏐', image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80' },
  { id: 'Swimming', name: 'Yüzme', emoji: '🏊', image: 'https://images.unsplash.com/photo-1530541930197-ff16ac968b0e?auto=format&fit=crop&w=800&q=80' },
  { id: 'Fitness', name: 'Fitness (Gym)', emoji: '🏋️', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80' },
  { id: 'Cricket', name: 'Kriket', emoji: '🏏', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80' },
  { id: 'Rugby', name: 'Ragbi', emoji: '🏉', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80' },
  { id: 'Table Tennis', name: 'Masa Tenisi', emoji: '🏓', image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=800&q=80' },
  { id: 'Badminton', name: 'Badminton', emoji: '🏸', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80' },
  { id: 'Baseball', name: 'Beyzbol', emoji: '⚾', image: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=800&q=80' },
  { id: 'Golf', name: 'Golf', emoji: '⛳', image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80' },
  { id: 'Athletics', name: 'Atletizm', emoji: '🏃', image: 'https://images.unsplash.com/photo-1552674605-db6ffd4faceb?auto=format&fit=crop&w=800&q=80' },
  { id: 'Gymnastics', name: 'Jimnastik', emoji: '🤸', image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&w=800&q=80' },
  { id: 'Cycling', name: 'Bisiklet', emoji: '🚴', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80' },
  { id: 'IceHockey', name: 'Buz Hokeyi', emoji: '🏒', image: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80' },
  { id: 'American Football', name: 'Amerikan Futbolu', emoji: '🏈', image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&w=800&q=80' },
  { id: 'Esports', name: 'E-Spor', emoji: '🎮', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80' },
  { id: 'MMA', name: 'MMA (Mixed Martial Arts)', emoji: '🤼‍♂️', image: 'https://picsum.photos/seed/mma/800/600' },
  { id: 'Boxing', name: 'Boks', emoji: '🥊', image: 'https://picsum.photos/seed/boxing/800/600' },
  { id: 'Kickboxing', name: 'Kickboks', emoji: '🥋', image: 'https://picsum.photos/seed/kickboxing/800/600' },
  { id: 'MuayThai', name: 'Muay Thai', emoji: '🥊', image: 'https://picsum.photos/seed/muaythai/800/600' },
  { id: 'BJJ', name: 'Brezilya Jiu-Jitsu (BJJ)', emoji: '🥋', image: 'https://picsum.photos/seed/bjj/800/600' },
  { id: 'Wrestling', name: 'Güreş (Serbest & Grekoromen)', emoji: '🤼', image: 'https://picsum.photos/seed/wrestling/800/600' },
  { id: 'Judo', name: 'Judo', emoji: '🥋', image: 'https://picsum.photos/seed/judo/800/600' },
  { id: 'Taekwondo', name: 'Tekvando', emoji: '🥋', image: 'https://picsum.photos/seed/taekwondo/800/600' },
  { id: 'Karate', name: 'Karate', emoji: '🥋', image: 'https://picsum.photos/seed/karate/800/600' },
  { id: 'KungFu', name: 'Kung Fu (Wushu)', emoji: '🥋', image: 'https://picsum.photos/seed/kungfu/800/600' },
  { id: 'KravMaga', name: 'Krav Maga', emoji: '🛡️', image: 'https://picsum.photos/seed/kravmaga/800/600' },
  { id: 'Aikido', name: 'Aikido', emoji: '🥋', image: 'https://picsum.photos/seed/aikido/800/600' },
  { id: 'Sambo', name: 'Sambo', emoji: '🤼‍♂️', image: 'https://picsum.photos/seed/sambo/800/600' },
  { id: 'Lethwei', name: 'Lethwei', emoji: '🥊', image: 'https://picsum.photos/seed/lethwei/800/600' },
  { id: 'Sanda', name: 'Sanda (Chinese Kickboxing)', emoji: '🥋', image: 'https://picsum.photos/seed/sanda/800/600' },
  { id: 'Capoeira', name: 'Capoeira', emoji: '🤸', image: 'https://picsum.photos/seed/capoeira/800/600' },
  { id: 'ValeTudo', name: 'Vale Tudo', emoji: '🤼', image: 'https://picsum.photos/seed/valetudo/800/600' },
  { id: 'Pankration', name: 'Pankration', emoji: '🤼‍♂️', image: 'https://picsum.photos/seed/pankration/800/600' },
  { id: 'Savate', name: 'Savate (Fransız boksu)', emoji: '🥊', image: 'https://picsum.photos/seed/savate/800/600' },
  { id: 'Hapkido', name: 'Hapkido', emoji: '🥋', image: 'https://picsum.photos/seed/hapkido/800/600' },
];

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
