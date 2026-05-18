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
  {
    id: 'c6',
    name: 'Bebek Parkı Streetball',
    location: 'Beşiktaş, İstanbul',
    lat: 41.0450,
    lng: 29.0435,
    price: 100,
    currency: '₺',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1544919396-d1306bc399ac?q=80&w=800&auto=format&fit=crop',
    occupancy: 90,
    sport: 'Basketball',
    description: 'Şehrin en popüler açık hava basketbol sahası. Çoğunlukla pick-up maçlar oynanır.',
    maxPlayers: 10,
    positions: {}
  },
  {
    id: 'c7',
    name: 'Caddebostan Sahil Voleybolu',
    location: 'Kadıköy, İstanbul',
    lat: 40.9632,
    lng: 29.0620,
    price: 200,
    currency: '₺',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=800&auto=format&fit=crop',
    occupancy: 15,
    sport: 'Volleyball', // Plaj voleybolu
    description: 'Deniz kenarında kum kort. Akşam voleybolu için özel ışıklandırma.',
    maxPlayers: 4,
    positions: {}
  },
  {
    id: 'c8',
    name: 'Maslak Arena Halı Saha',
    location: 'Sarıyer, İstanbul',
    lat: 41.1121,
    lng: 29.0203,
    price: 1200,
    currency: '₺',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1589487391730-58f20ad8cb78?q=80&w=800&auto=format&fit=crop',
    occupancy: 100,
    sport: 'Football',
    description: 'FIFA standartlarında suni çim saha. Maç kaydı ve VAR sistemi opsiyonel olarak sunulmaktadır.',
    maxPlayers: 14,
    positions: {}
  },
  {
    id: 'c9',
    name: 'Ataşehir Squash Club',
    location: 'Ataşehir, İstanbul',
    lat: 40.9850,
    lng: 29.1120,
    price: 300,
    currency: '₺',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1620025178712-42171fcf1b8c?q=80&w=800&auto=format&fit=crop',
    occupancy: 30,
    sport: 'Squash',
    description: 'Cam kaplı tam profesyonel squash kortları. Raket ve top kiralama mevcuttur.',
    maxPlayers: 2,
    positions: {}
  },
  {
    id: 'c10',
    name: 'Silivrikapı Buz Pisti',
    location: 'Zeytinburnu, İstanbul',
    lat: 41.0116,
    lng: 28.9172,
    price: 400,
    currency: '₺',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1549445952-b6647d6eafb8?q=80&w=800&auto=format&fit=crop',
    occupancy: 45,
    sport: 'IceHockey',
    description: 'Standart ölçülerde kapalı buz hokeyi sahası.',
    maxPlayers: 24,
    positions: {}
  },
  {
    id: 'c11',
    name: 'Kadıköy Boks Salonu',
    location: 'Kadıköy, İstanbul',
    lat: 40.9902,
    lng: 29.0280,
    price: 450,
    currency: '₺',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1549719386-74dfc97dd532?q=80&w=800&auto=format&fit=crop',
    occupancy: 25,
    sport: 'Boxing',
    description: 'Profesyonel ring ve kum torbası istasyonları. Grup dersleri ve bireysel alanlar.',
    maxPlayers: 12,
    positions: {}
  },
  {
    id: 'c12',
    name: 'Bostancı Masa Tenisi Salonu',
    location: 'Kadıköy, İstanbul',
    lat: 40.9567,
    lng: 29.0963,
    price: 120,
    currency: '₺',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0822?q=80&w=800&auto=format&fit=crop',
    occupancy: 60,
    sport: 'Table Tennis',
    description: 'Klisimalı ferah salon, 15 ITTF onaylı profesyonel masa, ücretsiz top kiralama.',
    maxPlayers: 30,
    positions: {}
  },
  {
    id: 'c13',
    name: 'Tozkoparan Yüzme Havuzu',
    location: 'Güngören, İstanbul',
    lat: 41.0252,
    lng: 28.8950,
    price: 150,
    currency: '₺',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    occupancy: 10,
    sport: 'Swimming',
    description: 'Olimpik standartlarda, kapalı ve ısıtmalı yüzme havuzu.',
    maxPlayers: 50,
    positions: {}
  },
  {
    id: 'c14',
    name: 'Caddebostan Bisiklet Yolu',
    location: 'Kadıköy, İstanbul',
    lat: 40.9632,
    lng: 29.0620,
    price: 0,
    currency: '₺',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1507034589631-9433cc6bc453?q=80&w=800&auto=format&fit=crop',
    occupancy: 30,
    sport: 'Cycling',
    description: 'Sahil şeridi boyunca uzanan kesintisiz bisiklet parkuru.',
    maxPlayers: 100,
    positions: {}
  },
  {
    id: 'c15',
    name: 'Bomonti Crossfit Box',
    location: 'Şişli, İstanbul',
    lat: 41.0594,
    lng: 28.9806,
    price: 300,
    currency: '₺',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
    occupancy: 80,
    sport: 'Fitness',
    description: 'Açık hava çalışma alanı da bulunan ferah ve geniş bir CrossFit kutusu.',
    maxPlayers: 20,
    positions: {}
  },
  {
    id: 'c16',
    name: 'Tuzla Karting Park',
    location: 'Tuzla, İstanbul',
    lat: 40.8150,
    lng: 29.3550,
    price: 750,
    currency: '₺',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1596727147705-61a532a659bd?q=80&w=800&auto=format&fit=crop',
    occupancy: 40,
    sport: 'Motorsport',
    description: 'Profesyonel go-kart pisti. Zaman tutma sistemi ve kask kiralama dahildir.',
    maxPlayers: 15,
    positions: {}
  },
  {
    id: 'c17',
    name: 'İBB Hidayet Türkoğlu Kapalı Salonu',
    location: 'Bayrampaşa, İstanbul',
    lat: 41.0550,
    lng: 28.8950,
    price: 400,
    currency: '₺',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1544919396-d1306bc399ac?q=80&w=800&auto=format&fit=crop',
    occupancy: 20,
    sport: 'Handball',
    description: 'Uluslararası standartlarda hentbol sahası ve tribünler.',
    maxPlayers: 14,
    positions: {}
  },
  {
    id: 'c18',
    name: 'Etiler Badminton Akademi',
    location: 'Beşiktaş, İstanbul',
    lat: 41.0850,
    lng: 29.0350,
    price: 350,
    currency: '₺',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1626225967045-2c76b2faf6cf?q=80&w=800&auto=format&fit=crop',
    occupancy: 15,
    sport: 'Badminton',
    description: 'Yüksek tavanlı, profesyonel zeminli kapalı badminton kortları.',
    maxPlayers: 4,
    positions: {}
  },
  {
    id: 'c19',
    name: 'Balaban Fight Academy',
    location: 'Şişli, İstanbul',
    lat: 41.0650,
    lng: 28.9850,
    price: 600,
    currency: '₺',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1552072027-2bc38cd0065c?q=80&w=800&auto=format&fit=crop',
    occupancy: 60,
    sport: 'MMA',
    description: 'Oktagon ve grappling alanı ile profesyonel dövüş sanatları merkezi.',
    maxPlayers: 20,
    positions: {}
  },
  {
    id: 'c20',
    name: 'Acıbadem Padel Hub',
    location: 'Üsküdar, İstanbul',
    lat: 41.0020,
    lng: 29.0450,
    price: 1100,
    currency: '₺',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1632766324294-f25206300170?q=80&w=800&auto=format&fit=crop',
    occupancy: 95,
    sport: 'Padel',
    description: 'İstanbul\'un en popüler padel merkezi. Kafe ve sosyal alan imkanı.',
    maxPlayers: 4,
    positions: {}
  },
  {
    id: 'c21',
    name: 'Vefa Stadı Halı Saha',
    location: 'Fatih, İstanbul',
    lat: 41.0189,
    lng: 28.9378,
    price: 500,
    currency: '₺',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    occupancy: 30,
    sport: 'Football',
    description: 'Tarihi yarımadada harika bir futbol deneyimi.',
    maxPlayers: 14,
    positions: {
      'p1': { id: 'p1', name: 'Kaleci', available: false },
      'p2': { id: 'p2', name: 'Defans', available: true },
      'p3': { id: 'p3', name: 'Forvet', available: false }
    }
  },
  {
    id: 'c22',
    name: 'Gümüşsuyu Basketbol Sahası',
    location: 'Beyoğlu, İstanbul',
    lat: 41.0370,
    lng: 28.9850,
    price: 100,
    currency: '₺',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1544919396-d1306bc399ac?auto=format&fit=crop&w=800&q=80',
    occupancy: 10,
    sport: 'Basketball',
    description: 'Boğaz manzaralı basketbol keyfi.',
    maxPlayers: 10,
    positions: {
      'p1': { id: 'p1', name: 'Oyun Kurucu', available: true },
      'p2': { id: 'p2', name: 'Pivot', available: false }
    }
  },
  {
    id: 'c23',
    name: 'Bağdat Caddesi Tenis Kortu',
    location: 'Erenköy, İstanbul',
    lat: 40.9700,
    lng: 29.0750,
    price: 700,
    currency: '₺',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?auto=format&fit=crop&w=800&q=80',
    occupancy: 50,
    sport: 'Tennis',
    description: 'Şehrin kalbinde tenis akademisi.',
    maxPlayers: 4,
    positions: {
      'p1': { id: 'p1', name: 'Oyuncu 1', available: true },
      'p2': { id: 'p2', name: 'Oyuncu 2', available: false }
    }
  },
  {
    id: 'c24',
    name: 'Sarıyer Sahil Voleybolu',
    location: 'Sarıyer, İstanbul',
    lat: 41.1650,
    lng: 29.0550,
    price: 250,
    currency: '₺',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1592652680101-b2586616618e?auto=format&fit=crop&w=800&q=80',
    occupancy: 15,
    sport: 'Volleyball',
    description: 'Kum voleybolu için ideal nokta.',
    maxPlayers: 12,
    positions: {
      'p1': { id: 'p1', name: 'Servisçi', available: true },
      'p2': { id: 'p2', name: 'Smaçör', available: false }
    }
  },
  {
    id: 'c25',
    name: 'Zincirlikuyu Karma Dövüş Alanı',
    location: 'Şişli, İstanbul',
    lat: 41.0680,
    lng: 29.0110,
    price: 800,
    currency: '₺',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1552072027-2bc38cd0065c?auto=format&fit=crop&w=800&q=80',
    occupancy: 70,
    sport: 'MMA',
    description: 'Profesyonel sparring ve antrenman salonu.',
    maxPlayers: 20,
    positions: {
      'p1': { id: 'p1', name: 'Partner 1', available: true },
      'p2': { id: 'p2', name: 'Partner 2', available: false }
    }
  }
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
    name: 'İstanbul Halı Saha Şampiyonlar Ligi',
    sport: 'Football',
    status: 'ongoing',
    location: 'İkitelli, İstanbul',
    reward: '₺50.000 + Kupa',
    participants: 16,
    maxParticipants: 16,
    startDate: '12 Haz 2024',
    organizer: 'VitaPlatz Events',
    lat: 41.0744,
    lng: 28.7656,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    teams: [
      { id: 'tm1', name: 'Zeytinburnu Kartalları', logo: '⚽' },
      { id: 'tm2', name: 'İkitelli Spor', logo: '🏆' },
      { id: 'tm3', name: 'Kadıköy Rangers', logo: '🦁' },
      { id: 'tm4', name: 'Beşiktaş United', logo: '🦅' },
      { id: 'tm5', name: 'Moda City', logo: '⚓' },
      { id: 'tm6', name: 'Etiler FC', logo: '💎' },
      { id: 'tm7', name: 'Tarabya Tenis', logo: '🎾' },
      { id: 'tm8', name: 'Sarıyer Sahil', logo: '🌊' }
    ],
    matches: [
      // Quarter Finals
      { id: 'm-q1', round: 1, position: 0, teamAId: 'tm1', teamBId: 'tm2', teamAScore: 3, teamBScore: 1, status: 'finished', winnerId: 'tm1' },
      { id: 'm-q2', round: 1, position: 1, teamAId: 'tm3', teamBId: 'tm4', teamAScore: 0, teamBScore: 2, status: 'finished', winnerId: 'tm4' },
      { id: 'm-q3', round: 1, position: 2, teamAId: 'tm5', teamBId: 'tm6', teamAScore: 2, teamBScore: 2, status: 'finished', winnerId: 'tm6' },
      { id: 'm-q4', round: 1, position: 3, teamAId: 'tm7', teamBId: 'tm8', teamAScore: 1, teamBScore: 0, status: 'finished', winnerId: 'tm7' },
      // Semi Finals
      { id: 'm-s1', round: 2, position: 0, teamAId: 'tm1', teamBId: 'tm4', teamAScore: 2, teamBScore: 2, status: 'live' },
      { id: 'm-s2', round: 2, position: 1, teamAId: 'tm6', teamBId: 'tm7', teamAScore: 0, teamBScore: 0, status: 'upcoming' },
      // Final
      { id: 'm-f1', round: 3, position: 0, teamAId: 'TBD', teamBId: 'TBD', teamAScore: 0, teamBScore: 0, status: 'upcoming' }
    ]
  },
  {
    id: 't2',
    name: '3x3 Sokak Basketbolu Turnuvası',
    sport: 'Basketball',
    status: 'upcoming',
    location: 'Bebek Parkı, İstanbul',
    reward: '₺10.000 + Hediye Çeki',
    participants: 12,
    maxParticipants: 16,
    startDate: '20 Tem 2024',
    organizer: 'Streetball TR',
    lat: 41.0450,
    lng: 29.0435,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    teams: [],
    matches: []
  }
];


export const CONFIGURATIONS = [
  { id: 'api-main', key: 'api_url', value: 'https://api.vitaplatz.com' },
  { id: 'support-email', key: 'support_email', value: 'support@vitaplatz.com' }
];
