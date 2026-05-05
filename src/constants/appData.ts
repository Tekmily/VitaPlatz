import { User, Post, Match, Court, Tournament, Club, SportBranch } from '../types';

export const CLUBS: Club[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = ['Football', 'Cricket', 'Basketball', 'Hockey', 'Tennis', 'Volleyball', 'Table Tennis', 'Badminton', 'Baseball', 'Rugby', 'Golf', 'American Football', 'Athletics', 'Swimming', 'Fitness', 'Cycling', 'Amateur Football', 'Padel', 'Club Tennis', 'Street Basketball', 'Beach Volleyball', 'Club Badminton', 'Club Table Tennis', 'Squash', 'Handball', 'Boxing', 'Judo', 'Taekwondo', 'Karate', 'Wrestling', 'Weightlifting', 'Rowing', 'Canoeing', 'Sailing', 'Triathlon', 'Archery', 'Shooting', 'Skateboarding', 'Climbing', 'Surfing', 'Figure Skating', 'Speed Skating', 'Curling', 'Snowboarding', 'Alpine Skiing', 'Cross-country Skiing', 'MMA', 'Running', 'Other'][i % 49];
  return {
    id: `t${i + 1}`,
    name: `${sport} Club ${i + 1}`,
    logo: '🛡️',
    members: 10 + (i % 15),
    wins: i % 30,
    points: i * 10,
    xp: i * 100,
    branch: sport as any,
    bio: `Official ${sport} club.`,
    isVerified: i % 10 === 0,
    chemistryScore: 50 + (i % 50)
  };
});

export const USERS: User[] = [
  {
    id: '1',
    name: 'Yusuf TEKMIL',
    username: 'yusuftekmil',
    email: 'yusuftekmil@vitaplatz.com',
    phoneNumber: '+905001234567',
    avatar: 'https://i.pravatar.cc/150?u=yusuf',
    location: 'İstanbul, TR',
    branch: 'Football',
    level: 'Elite',
    xp: 12500,
    rank: 'MASTER',
    streak: 45,
    followers: Array.from({ length: 1240 }, (_, i) => `follower-${i}`),
    following: Array.from({ length: 85 }, (_, i) => `following-${i}`),
    bio: '⚽ Professional Footballer | 💻 Tech Enthusiast | 📍 Istanbul\n"Sadece en iyisi yeterlidir."',
    isVerified: true,
    hasStory: true,
    lookingForMates: [{ 
      branch: 'Football', 
      isEnabled: true,
      preferences: {
        level: 'Elite',
        gender: 'Erkek',
        ageRange: '18-35'
      }
    }],
    VtCoinBalance: 8500,
    transactions: [],
    savedPosts: [],
    role: 'admin',
    sportRole: 'Orta Saha',
    extraDetails: {
      'Favori Takım': 'Beşiktaş',
      'Oynadığı Mevki': '10 Numara',
      'Tercih Edilen Ayak': 'Sağ'
    },
    trustScore: {
      score: 95,
      badge: 'Çok Güvenilir',
      reviewCount: 42,
      averageRating: 4.9
    }
  },
  {
    id: '2',
    name: 'Ali Öztürk',
    username: 'aliozturk',
    email: 'ali@vitaplatz.com',
    phoneNumber: '+905001112233',
    avatar: 'https://i.pravatar.cc/150?u=ali',
    location: 'Berlin, DE',
    branch: 'Basketball',
    level: 'Professional',
    xp: 7200,
    rank: 'DIAMOND',
    streak: 45,
    followers: [],
    following: [],
    bio: 'Basketball is life 🏀\nSaha arkadaslari ariyorum!',
    isLive: true,
    lookingForMates: [{ 
      branch: 'Basketball', 
      isEnabled: true,
      preferences: {
        level: 'Professional',
        gender: 'Erkek',
        ageRange: '20-30'
      }
    }],
    VtCoinBalance: 1200,
    role: 'user',
    sportRole: 'Oyun Kurucu',
    extraDetails: {
      'Boy': '190cm',
      'Kilo': '88kg'
    },
    trustScore: {
      score: 80,
      badge: 'Güvenilir Kullanıcı',
      reviewCount: 15,
      averageRating: 4.5
    }
  },
  {
    id: '3',
    name: 'Sude Kaya',
    username: 'sudekaya',
    email: 'sude@vitaplatz.com',
    phoneNumber: '+905009998877',
    avatar: 'https://i.pravatar.cc/150?u=sude',
    location: 'Ankara, TR',
    branch: 'Tennis',
    level: 'Intermediate',
    xp: 2100,
    rank: 'GOLD II',
    streak: 5,
    followers: [],
    following: [],
    bio: 'Tennis player | Nature lover | Yoga enthusiast',
    hasStory: true,
    VtCoinBalance: 300,
    role: 'user',
    sportRole: 'Tekler',
    extraDetails: {
      'Favori Kort': 'Toprak',
      'Tenis Raketi': 'Wilson'
    },
    trustScore: {
      score: 70,
      badge: 'Güvenilir Kullanıcı',
      reviewCount: 8,
      averageRating: 4.2
    }
  }
];

export const POSTS: Post[] = [
  {
    id: 'p1',
    authorId: '1',
    type: 'post',
    visibility: 'public',
    content: 'Bugünkü antrenman harikaydı! Kendimi her geçen gün geliştiriyorum. #training #football #motivation',
    media: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    mediaType: 'image',
    hashtags: ['training', 'football', 'motivation'],
    likes: 1240,
    comments: 45,
    shares: 12,
    reposts: 5,
    views: 5600,
    likedBy: ['2', '3', '4'],
    repostedBy: [],
    timestamp: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'p2',
    authorId: '2',
    type: 'reel',
    visibility: 'public',
    content: '3 sayılık atış antrenmanı! 🏀 #basketball #practice #hoops',
    media: 'https://player.vimeo.com/external/371433846.sd.mp4?s=2315143a5796a7d7671d60613ba58c67c519c5c9&profile_id=164&oauth2_token_id=57447761',
    mediaType: 'video',
    hashtags: ['basketball', 'practice', 'hoops'],
    likes: 850,
    comments: 20,
    shares: 5,
    reposts: 2,
    views: 3200,
    likedBy: ['1', '3'],
    repostedBy: [],
    timestamp: new Date(Date.now() - 7200000).toISOString()
  }
];

export const COURTS: Court[] = [
  {
    id: 'c1',
    name: 'Atatürk Olimpiyat Stadı Yan Saha',
    location: 'İkitelli, İstanbul',
    lat: 41.0744,
    lng: 28.7656,
    price: 450,
    currency: '₺',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    occupancy: 65,
    sport: 'Football',
    description: 'Profesyonel zemin, gece aydınlatması mevcut.',
    maxPlayers: 14,
    positions: {}
  }
];

export const MATCHS: Match[] = [
  {
    id: 'm1',
    sport: 'Football',
    teamA: { name: 'Efsaneler FC', logo: '⚽', score: 2 },
    teamB: { name: 'Gençlergücü', logo: '🏆', score: 1 },
    status: 'live',
    minute: 75,
    timestamp: new Date().toISOString()
  }
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    name: 'İstanbul Veteranlar Ligi',
    sport: 'Football' as any,
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    teams: [],
    matches: []
  }
];

export const CONFIGURATIONS = [
  { id: 'api-main', key: 'api_url', value: 'https://api.vitaplatz.com' },
  { id: 'support-email', key: 'support_email', value: 'support@vitaplatz.com' }
];
