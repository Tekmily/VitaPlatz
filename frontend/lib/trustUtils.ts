import { UserReview, TrustScore } from '../types';

const BANNED_WORDS = ['argo1', 'argo2', 'kufur1', 'kufur2']; // Örnek yasaklı kelimeler

export const filterProfanity = (text: string): string => {
  let filteredText = text;
  BANNED_WORDS.forEach(word => {
    const regex = new RegExp(word, 'gi');
    filteredText = filteredText.replace(regex, '***');
  });
  return filteredText;
};

export const calculateTrustScore = (reviews: UserReview[]): TrustScore => {
  if (!reviews || reviews.length === 0) {
    return {
      score: 0,
      badge: 'Düşük Güven',
      reviewCount: 0,
      averageRating: 0
    };
  }

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating = totalRating / reviews.length;
  
  // Basit bir güven skoru algoritması: (Ortalama Puan / 5) * 100
  // Gerçek bir sistemde yorum sayısı ve zaman faktörü de eklenir.
  let score = (averageRating / 5) * 100;
  
  // Yorum sayısı bonusu (maksimum 10 puan)
  const countBonus = Math.min(reviews.length, 10);
  score = Math.min(score + countBonus, 100);

  let badge: TrustScore['badge'] = 'Düşük Güven';
  if (score >= 90) badge = 'Çok Güvenilir';
  else if (score >= 80) badge = 'Güvenilir Kullanıcı';
  else if (score >= 60) badge = 'Orta Seviye';

  return {
    score: Math.round(score),
    badge,
    reviewCount: reviews.length,
    averageRating: Number(averageRating.toFixed(1))
  };
};

export const STRUCTURED_TAGS = [
  'Güvenilir',
  'Dakik',
  'İletişimi güçlü',
  'Tavsiye ederim',
  'Profesyonel',
  'Fair-play',
  'Takım oyuncusu'
];
