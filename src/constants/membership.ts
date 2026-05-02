import { MembershipTier } from '@/types';
import { Shield, Zap, Crown, Star, TrendingUp, Users, Target, Video, MapPin, Award } from 'lucide-react';

export interface MembershipBenefit {
  id: string;
  label: string;
  icon: any;
  available: boolean;
  limit?: string;
  description?: string;
}

export interface TierConfig {
  tier: MembershipTier;
  price: string;
  period: string;
  color: string;
  accentColor: string;
  badge: string;
  description: string;
  benefits: MembershipBenefit[];
  isPopular?: boolean;
}

export const MEMBERSHIP_TIERS: TierConfig[] = [
  {
    tier: 'Standart',
    price: '0₺',
    period: 'Sonsuza Kadar',
    color: 'text-white/60',
    accentColor: '#ffffff99',
    badge: 'FREE',
    description: 'Spor dünyasına adım atmak için ihtiyacın olan temel özellikler.',
    benefits: [
      { id: 'feed', label: 'Sosyal Akış Erişimi', icon: Users, available: true },
      { id: 'matches', label: 'Maç Arama & İzleme', icon: Target, available: true },
      { id: 'ai_basic', label: 'Temel AI Önerileri', icon: Zap, available: true, limit: 'Günlük 3' },
      { id: 'profile', label: 'Kişisel Oyuncu Kartı', icon: Star, available: true },
      { id: 'scout_basic', label: 'Temel İstatistik Takibi', icon: TrendingUp, available: true },
      { id: 'ads', label: 'Reklamlı Deneyim', icon: Shield, available: true },
      { id: 'priority', label: 'Öncelikli Rezervasyon', icon: MapPin, available: false },
      { id: 'ai_scout', label: 'Gelişmiş AI Scouting', icon: Crown, available: false },
      { id: 'cv_analysis', label: 'Video CV Analizi', icon: Video, available: false },
    ]
  },
  {
    tier: 'Profesyonel',
    price: '149₺',
    period: 'aylık',
    color: 'text-blue-400',
    accentColor: '#60a5fa',
    badge: 'PRO',
    description: 'Performansını artırmak ve ağını genişletmek isteyenler için.',
    isPopular: true,
    benefits: [
      { id: 'feed', label: 'Sosyal Akış Erişimi', icon: Users, available: true },
      { id: 'matches', label: 'Maç Arama & İzleme', icon: Target, available: true },
      { id: 'ai_basic', label: 'Sınırsız AI Önerileri', icon: Zap, available: true, limit: 'Sınırsız' },
      { id: 'profile', label: 'Özel Pro Oyuncu Kartı', icon: Star, available: true },
      { id: 'scout_pro', label: 'Gelişmiş Performans Analitiği', icon: TrendingUp, available: true },
      { id: 'no_ads', label: 'Reklamsız Deneyim', icon: Shield, available: true },
      { id: 'priority', label: 'Öncelikli Rezervasyon', icon: MapPin, available: true },
      { id: 'ai_scout', label: 'Haftalık Scouting Raporu', icon: Crown, available: true },
      { id: 'cv_analysis', label: 'Temel Video Analizi', icon: Video, available: true },
    ]
  },
  {
    tier: 'Elit',
    price: '299₺',
    period: 'aylık',
    color: 'text-amber-400',
    accentColor: '#fbbf24',
    badge: 'ELITE',
    description: 'Profesyonel kariyer hedefleyen sporcular için tam kapsamlı paket.',
    benefits: [
      { id: 'all_pro', label: 'Tüm Pro Özellikleri', icon: Zap, available: true },
      { id: 'ai_scout_full', label: 'Anlık AI Scouting Raporları', icon: Crown, available: true },
      { id: 'cv_analysis_full', label: 'Detaylı CV & Hareket Analizi', icon: Video, available: true },
      { id: 'scout_connect', label: 'Scoutlar ile Doğrudan İletişim', icon: Users, available: true },
      { id: 'exclusive_events', label: 'Özel Turnuva Davetiyeleri', icon: Award, available: true },
      { id: 'network_elite', label: 'Elit Networking Ağı', icon: Target, available: true },
      { id: 'support_247', label: '7/24 Özel Danışmanlık', icon: Shield, available: true },
    ]
  }
];

export const isPro = (user: any): boolean => {
  return user?.membershipTier === 'Profesyonel' || user?.membershipTier === 'Elit';
};

export const isElite = (user: any): boolean => {
  return user?.membershipTier === 'Elit';
};

export const hasMembershipFeature = (user: any, featureId: string): boolean => {
  const tier = user?.membershipTier || 'Standart';
  const config = MEMBERSHIP_TIERS.find(t => t.tier === tier);
  if (!config) return false;
  
  // Basic logic: Elit has everything, Pro has most, Standart has some
  if (tier === 'Elit') return true;
  
  const benefit = config.benefits.find(b => b.id === featureId);
  return benefit?.available || false;
};
