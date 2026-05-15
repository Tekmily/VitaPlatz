import { User, Post, Match, Court, Tournament, Club, SportBranch, Chat, Message } from '../types';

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
    transactions: [
      {
        id: 'tx-1',
        type: 'reward',
        amount: 500,
        description: 'Elite Seviye Ödülü',
        timestamp: new Date().toISOString()
      },
      {
        id: 'tx-2',
        type: 'booking',
        amount: -450,
        description: 'Saha Rezervasyonu - Atatürk Olimpiyat',
        timestamp: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'tx-3',
        type: 'deposit',
        amount: 1000,
        description: 'Kredi Yükleme',
        timestamp: new Date(Date.now() - 172800000).toISOString()
      }
    ],
    savedPosts: [],
    mateGroups: [
      {
        id: 'group-1',
        name: 'Halı Saha Ekibi',
        branch: 'Football',
        userIds: ['2', '3']
      },
      {
        id: 'group-2',
        name: 'Gece Basketçileri',
        branch: 'Basketball',
        userIds: ['2']
      }
    ],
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
  },
  ...Array.from({ length: 25 }).map((_, i) => ({
    id: `mock-user-${i}`,
    name: `Test User ${i}`,
    username: `testuser_${i}`,
    email: `test${i}@vitaplatz.com`,
    phoneNumber: `+9050000000${i.toString().padStart(2, '0')}`,
    avatar: `https://i.pravatar.cc/150?u=mock-user-${i}`,
    location: 'Istanbul, TR',
    branch: 'Football',
    level: 'Intermediate',
    xp: Math.floor(Math.random() * 5000),
    rank: 'GOLD I' as any,
    streak: Math.floor(Math.random() * 20),
    followers: [],
    following: [],
    bio: `Random mock user bio ${i}`,
    VtCoinBalance: Math.floor(Math.random() * 1000),
    role: 'user' as any,
    isVerified: i % 5 === 0,
    hasStory: i % 3 === 0
  })) as User[],
  {
    id: 'u0000000-0000-0000-0000-000000000002',
    name: 'Mehmet Kaya',
    username: 'mehmetkaya',
    email: 'mehmet.k@example.com',
    phoneNumber: '+905001234568',
    avatar: 'https://i.pravatar.cc/150?u=a2',
    location: 'Ankara, TR',
    branch: 'Basketball',
    level: 'Advanced',
    xp: 8000,
    rank: 'DIAMOND' as any,
    streak: 12,
    followers: [],
    following: [],
    bio: 'Basketbol tutkunu. Ankara içi maçlara açığım.',
    isVerified: true,
    hasStory: false,
    lookingForMates: [],
    VtCoinBalance: 2000,
    role: 'user' as any,
    sportRole: 'Forvet',
    extraDetails: {
      'Boy': '192cm',
      'Pozisyon': 'SF'
    },
    trustScore: {
      score: 88,
      badge: 'Güvenilir Kullanıcı',
      reviewCount: 15,
      averageRating: 4.5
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
  },
  ...Array.from({ length: 25 }).map((_, i) => ({
    id: `mock-post-${i}`,
    authorId: `mock-user-${i}`,
    type: i % 4 === 0 ? 'reel' as any : 'post' as any,
    visibility: 'public' as any,
    content: `Bugün yeni bir rekor kırdım! Spor tutkusu asla bitmez. ${i} #sports #vitaPlatz #antrenman`,
    media: i % 3 === 0 
      ? 'https://player.vimeo.com/external/371433846.sd.mp4?s=2315143a5796a7d7671d60613ba58c67c519c5c9&profile_id=164&oauth2_token_id=57447761' 
      : i % 2 === 0 
        ? `https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80&sig=${i}` 
        : undefined,
    mediaType: i % 3 === 0 ? 'video' as any : i % 2 === 0 ? 'image' as any : undefined,
    hashtags: ['sports', 'vitaPlatz', 'antrenman'],
    likes: Math.floor(Math.random() * 1000) + 10,
    comments: Math.floor(Math.random() * 100),
    shares: Math.floor(Math.random() * 50),
    reposts: Math.floor(Math.random() * 20),
    views: Math.floor(Math.random() * 5000) + 100,
    likedBy: [],
    repostedBy: [],
    timestamp: new Date(Date.now() - Math.floor(Math.random() * 100000000)).toISOString()
  }))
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
    image: 'https://images.unsplash.com/photo-1544698310-74ea0d1f8ed7?q=80&w=800&auto=format&fit=crop',
    occupancy: 65,
    sport: 'Football',
    description: 'Profesyonel zemin, gece aydınlatması mevcut. Soyunma odaları ve duş imkanı vardır.',
    maxPlayers: 14,
    positions: {}
  },
  {
    id: 'c2',
    name: 'Moda Sahil Basketbol Alanı',
    location: 'Kadıköy, İstanbul',
    lat: 40.9847,
    lng: 29.0259,
    price: 150,
    currency: '₺',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1544919396-d1306bc399ac?q=80&w=800&auto=format&fit=crop',
    occupancy: 40,
    sport: 'Basketball',
    description: 'Deniz manzaralı açık saha. Zemin yeni yenilendi.',
    maxPlayers: 10,
    positions: {}
  },
  {
    id: 'c3',
    name: 'TED Tenis Akademisi',
    location: 'Tarabya, İstanbul',
    lat: 41.1401,
    lng: 29.0520,
    price: 600,
    currency: '₺',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=800&auto=format&fit=crop',
    occupancy: 20,
    sport: 'Tennis',
    description: 'Kapalı toprak kort. Profesyonel antrenör desteği mevcut.',
    maxPlayers: 4,
    positions: {}
  },
  {
    id: 'c4',
    name: 'Burhan Felek Voleybol Salonu',
    location: 'Üsküdar, İstanbul',
    lat: 41.0185,
    lng: 29.0345,
    price: 350,
    currency: '₺',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1592652680101-b2586616618e?q=80&w=800&auto=format&fit=crop',
    occupancy: 80,
    sport: 'Volleyball',
    description: 'Uluslararası standartlarda kapalı spor salonu.',
    maxPlayers: 12,
    positions: {}
  },
  {
    id: 'c5',
    name: 'İstinye Galasport Padel',
    location: 'Sarıyer, İstanbul',
    lat: 41.1090,
    lng: 29.0322,
    price: 800,
    currency: '₺',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1632766324294-f25206300170?q=80&w=800&auto=format&fit=crop',
    occupancy: 100,
    sport: 'Tennis', // Assuming Padel is treated under Tennis or Other for now
    description: 'Türkiye\'nin en iyi padel kortları. Ekipman kiralama mevcuttur.',
    maxPlayers: 4,
    positions: {}
  },
  ...Array.from({ length: 20 }).map((_, i) => ({
    id: `mock-court-${i}`,
    name: `VitaPlatz Arena ${i + 6}`,
    location: `İstanbul Bölgesi ${i + 6}`,
    lat: 41.0 + Math.random() * 0.1,
    lng: 28.9 + Math.random() * 0.1,
    price: 200 + Math.floor(Math.random() * 50) * 10,
    currency: '₺',
    rating: Number((4.0 + Math.random()).toFixed(1)),
    image: `https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80&sig=${i + 100}`,
    occupancy: Math.floor(Math.random() * 100),
    sport: ['Football', 'Basketball', 'Tennis', 'Volleyball'][i % 4] as any,
    description: `Modern spor tesisi ${i + 6}, turnuvalara uygun ve aydınlatmalı alan. Soyunma odası ve otopark imkanı mevcuttur.`,
    maxPlayers: 10 + Math.floor(Math.random() * 10),
    positions: {}
  }))
];

export const CHATS: Chat[] = [
  {
    id: 'chat-1',
    name: 'Real Madrid Hayranları',
    avatar: 'https://i.pravatar.cc/150?u=chat1',
    lastMsg: 'Hala Madrid!',
    time: '12:00',
    unread: 2,
    type: 'group'
  },
  {
    id: 'chat-2',
    name: 'Sude Kaya',
    avatar: 'https://i.pravatar.cc/150?u=sude',
    lastMsg: 'Kortu rezerve ettim, bekliyorum.',
    time: 'Dün',
    unread: 0,
    type: 'direct'
  }
];

export const MESSAGES: Message[] = [
  {
    id: 'm-1',
    chatId: 'chat-1',
    sender: 'ali',
    text: 'Selam millet, akşam maç var mı?',
    timestamp: new Date().toISOString(),
    isRead: true,
    type: 'text'
  },
  {
    id: 'm-2',
    chatId: 'chat-1',
    sender: 'yusuftekmil',
    text: 'Evet, Atatürk Olimpiyat stadındayız.',
    timestamp: new Date().toISOString(),
    isRead: true,
    type: 'text'
  },
  {
    id: 'm-3',
    chatId: 'chat-2',
    sender: 'sudekaya',
    text: 'Kortu rezerve ettim, bekliyorum.',
    timestamp: new Date().toISOString(),
    isRead: true,
    type: 'text'
  }
];

export const NOTIFICATIONS = [
  ...Array.from({ length: 25 }).map((_, i) => {
    const types = ['like', 'comment', 'friend_request', 'match_invite', 'system'];
    const type = types[i % types.length];
    const isSystem = type === 'system';
    return {
      id: `n-${i}`,
      type: type,
      title: type === 'like' ? 'Yeni Beğeni' : 
             type === 'comment' ? 'Yeni Yorum' : 
             type === 'friend_request' ? 'Arkadaşlık İsteği' : 
             type === 'match_invite' ? 'Maç Daveti' : 'Sistem Bildirimi',
      message: `${type === 'like' ? 'Bir gönderini beğendiler.' : 
                 type === 'comment' ? 'Gönderine yorum yaptılar.' : 
                 type === 'friend_request' ? 'Sana bir arkadaşlık isteği geldi.' :
                 type === 'match_invite' ? 'Yeni bir maça davet edildin!' : 
                 'Sistemden yeni bir duyuru var.'}`,
      time: `${i + 1}m`,
      isRead: i > 5,
      actorId: isSystem ? 'system' : `mock-user-${i % 20}`,
      postId: (type === 'like' || type === 'comment') ? `mock-post-${i % 25}` : undefined,
      matchId: type === 'match_invite' ? 'm1' : undefined
    };
  })
];

export const TRANSACTIONS = [
  {
    id: 'tx-1',
    type: 'reward',
    amount: 500,
    description: 'Elite Seviye Ödülü',
    timestamp: new Date().toISOString()
  },
  {
    id: 'tx-2',
    type: 'booking',
    amount: -450,
    description: 'Saha Rezervasyonu - Atatürk Olimpiyat',
    timestamp: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'tx-3',
    type: 'deposit',
    amount: 1000,
    description: 'Kredi Yükleme',
    timestamp: new Date(Date.now() - 172800000).toISOString()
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
  },
  {
    id: 't2',
    name: '3x3 Sokak Basketbolu Turnuvası',
    sport: 'Basketball' as any,
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    teams: [],
    matches: []
  },
  {
    id: 't3',
    name: 'VitaPlatz Tenis Cup 2024',
    sport: 'Tennis' as any,
    status: 'finished',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?auto=format&fit=crop&w=800&q=80',
    teams: [],
    matches: []
  },
  {
    id: 't4',
    name: 'Gece voleybolu Şöleni',
    sport: 'Volleyball' as any,
    status: 'ongoing',
    image: 'https://images.unsplash.com/photo-1592652680101-b2586616618e?auto=format&fit=crop&w=800&q=80',
    teams: [],
    matches: []
  }
];

export const CONFIGURATIONS = [
  { id: 'api-main', key: 'api_url', value: 'https://api.vitaplatz.com' },
  { id: 'support-email', key: 'support_email', value: 'support@vitaplatz.com' }
];
