export type SportBranch = 'Football' | 'Basketball' | 'Tennis' | 'Swimming' | 'MMA' | 'Running' | 'Volleyball' | 'Other';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional' | 'Elite';
export type Rank = 'BRONZE' | 'SILVER' | 'GOLD I' | 'GOLD II' | 'PLATINUM I' | 'PLATINUM II' | 'DIAMOND' | 'MASTER';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  location: string;
  branch: SportBranch;
  level: SkillLevel;
  xp: number;
  rank: Rank;
  streak: number;
  followers: string[]; // Changed to array of IDs
  following: string[]; // Changed to array of IDs
  bio: string;
  isVerified?: boolean;
  isLive?: boolean;
  hasStory?: boolean;
  VtCoinBalance: number; // Renamed from walletBalance
  transactions: Transaction[]; // Added
  savedPosts: string[]; // Added
  role: 'user' | 'admin' | 'owner';
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'booking';
  amount: number;
  description: string;
  timestamp: string;
}

export interface SettingsState {
  // Görünüm
  theme: 'system' | 'light' | 'dark';
  darkMode: boolean;
  animations: boolean;
  subtitles: boolean;
  // Bildirimler
  pushNotifications: boolean;
  dmNotifications: boolean;
  achievementNotifications: boolean;
  liveNotifications: boolean;
  // Gizlilik
  privateAccount: boolean;
  onlineStatus: boolean;
  locationVisible: boolean;
  searchVisible: boolean;
  activityStatus: boolean;
  // Medya
  autoPlay: boolean;
  startMuted: boolean;
  dataSaver: boolean;
  hdVideo: boolean;
  // Erişilebilirlik
  vibration: boolean;
  highContrast: boolean;
}

export interface Post {
  id: string;
  userId: string;
  type: 'post' | 'reel' | 'poll' | 'event';
  content: string;
  media?: string;
  likes: number;
  comments: number;
  timestamp: string;
  pollOptions?: { text: string; votes: number }[];
  eventDetails?: { date: string; location: string; attendees: number };
}

export interface Match {
  id: string;
  sport: SportBranch;
  teamA: { name: string; logo: string; score: number };
  teamB: { name: string; logo: string; score: number };
  status: 'live' | 'upcoming' | 'finished';
  minute?: number;
  timestamp: string;
  image?: string;
  channel?: string;
}

export interface Court {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  price: number;
  currency: string;
  rating: number;
  image: string;
  occupancy: number;
  sport: SportBranch;
  description: string;
  maxPlayers: number;
  positions: {
    [key: string]: {
      available: boolean;
      priceModifier?: number;
    };
  };
}

export interface Booking {
  id: string;
  courtId: string;
  userId: string;
  date: string;
  time: string;
  position: string;
  status: 'confirmed' | 'cancelled';
  price: number;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  members: number;
  wins: number;
  points: number;
  xp: number;
  branch: SportBranch;
  bio: string;
  joinStatus?: 'none' | 'pending' | 'joined';
}

export const DEMO_TEAMS: Team[] = [
  { id: 't1', name: 'FC Wolves', logo: '🐺', members: 24, wins: 45, points: 1200, xp: 8500, branch: 'Football', bio: 'Elite football club based in Istanbul.' },
  { id: 't2', name: 'Berlin Ballers', logo: '🏀', members: 12, wins: 32, points: 850, xp: 6200, branch: 'Basketball', bio: 'Street basketball legends from Berlin.' },
  { id: 't3', name: 'Ankara Aces', logo: '🎾', members: 8, wins: 15, points: 400, xp: 3100, branch: 'Tennis', bio: 'Professional tennis academy.' },
];

export const DEMO_USERS: User[] = [
  {
    id: '1',
    name: 'Yusuf TEKMIL',
    username: 'yusuftekmil',
    avatar: 'https://i.pravatar.cc/150?u=yusuf',
    location: 'İstanbul, TR',
    branch: 'Football',
    level: 'Elite',
    xp: 12500,
    rank: 'MASTER',
    streak: 45,
    followers: Array.from({ length: 12400 }, (_, i) => `follower-${i}`),
    following: Array.from({ length: 850 }, (_, i) => `following-${i}`),
    bio: '⚽ Professional Footballer | 💻 Tech Enthusiast | 📍 Istanbul\n"Sadece en iyisi yeterlidir."',
    isVerified: true,
    hasStory: true,
    VtCoinBalance: 8500,
    transactions: [
      { id: 'tx1', type: 'booking', amount: -150, description: 'Kort 1 Rezervasyonu', timestamp: new Date(Date.now() - 86400000).toISOString() },
      { id: 'tx2', type: 'deposit', amount: 5000, description: 'Bakiye Yükleme', timestamp: new Date(Date.now() - 172800000).toISOString() },
      { id: 'tx3', type: 'withdrawal', amount: -500, description: 'Para Çekme', timestamp: new Date(Date.now() - 259200000).toISOString() },
    ],
    savedPosts: [],
    role: 'admin'
  },
  {
    id: '2',
    name: 'Ali Öztürk',
    username: 'aliozturk',
    avatar: 'https://i.pravatar.cc/150?u=ali',
    location: 'Berlin',
    branch: 'Basketball',
    level: 'Professional',
    xp: 7200,
    rank: 'DIAMOND',
    streak: 45,
    followers: [],
    following: [],
    bio: 'Basketball is life 🏀',
    isLive: true,
    VtCoinBalance: 1200,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '3',
    name: 'Sude Kaya',
    username: 'sudekaya',
    avatar: 'https://i.pravatar.cc/150?u=sude',
    location: 'Ankara',
    branch: 'Tennis',
    level: 'Intermediate',
    xp: 2100,
    rank: 'GOLD II',
    streak: 5,
    followers: [],
    following: [],
    bio: 'Tennis player | Nature lover',
    hasStory: true,
    VtCoinBalance: 300,
    transactions: [],
    savedPosts: [],
    role: 'owner'
  },
  {
    id: '4',
    name: 'Emre Şahin',
    username: 'emresahin',
    avatar: 'https://i.pravatar.cc/150?u=emre',
    location: 'İzmir',
    branch: 'Swimming',
    level: 'Advanced',
    xp: 6000,
    rank: 'PLATINUM II',
    streak: 21,
    followers: [],
    following: [],
    bio: 'Swimmer | Fitness coach',
    VtCoinBalance: 850,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '5',
    name: 'Zeynep Çelik',
    username: 'zeynepcelik',
    avatar: 'https://i.pravatar.cc/150?u=zeynep',
    location: 'Köln',
    branch: 'Volleyball',
    level: 'Beginner',
    xp: 350,
    rank: 'BRONZE',
    streak: 2,
    followers: [],
    following: [],
    bio: 'Volleyball beginner',
    VtCoinBalance: 50,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '6',
    name: 'Kaan Demir',
    username: 'kaandemir',
    avatar: 'https://i.pravatar.cc/150?u=kaan',
    location: 'Hamburg',
    branch: 'MMA',
    level: 'Elite',
    xp: 9900,
    rank: 'MASTER',
    streak: 89,
    followers: [],
    following: [],
    bio: 'MMA Fighter | Elite Athlete',
    isVerified: true,
    isLive: true,
    VtCoinBalance: 15400,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '7',
    name: 'Lena Schmidt',
    username: 'lenaschmidt',
    avatar: 'https://i.pravatar.cc/150?u=lena',
    location: 'München',
    branch: 'Running',
    level: 'Advanced',
    xp: 3400,
    rank: 'GOLD I',
    streak: 15,
    followers: [],
    following: [],
    bio: 'Marathon runner',
    VtCoinBalance: 420,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '8',
    name: 'Carlos Ruiz',
    username: 'carlosruiz',
    avatar: 'https://i.pravatar.cc/150?u=carlos',
    location: 'Barcelona',
    branch: 'Football',
    level: 'Elite',
    xp: 8800,
    rank: 'DIAMOND',
    streak: 60,
    followers: [],
    following: [],
    bio: 'Football Coach | Tactical Expert',
    isVerified: true,
    VtCoinBalance: 8900,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '9',
    name: 'Merve Demir',
    username: 'mervedemir',
    avatar: 'https://i.pravatar.cc/150?u=merve',
    location: 'İstanbul',
    branch: 'Football',
    level: 'Intermediate',
    xp: 1200,
    rank: 'GOLD I',
    streak: 3,
    followers: [],
    following: [],
    bio: 'Football enthusiast',
    hasStory: true,
    VtCoinBalance: 200,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '10',
    name: 'Caner Yılmaz',
    username: 'caneryilmaz',
    avatar: 'https://i.pravatar.cc/150?u=caner',
    location: 'Ankara',
    branch: 'Basketball',
    level: 'Advanced',
    xp: 4500,
    rank: 'PLATINUM II',
    streak: 15,
    followers: [],
    following: [],
    bio: 'Ball is life',
    hasStory: true,
    VtCoinBalance: 1500,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '11',
    name: 'Ayşe Yıldız',
    username: 'ayseyildiz',
    avatar: 'https://i.pravatar.cc/150?u=ayse',
    location: 'İzmir',
    branch: 'Tennis',
    level: 'Beginner',
    xp: 500,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Tennis learner',
    hasStory: true,
    VtCoinBalance: 100,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '12',
    name: 'Burak Korkmaz',
    username: 'burakkorkmaz',
    avatar: 'https://i.pravatar.cc/150?u=burak',
    location: 'Antalya',
    branch: 'Swimming',
    level: 'Professional',
    xp: 8000,
    rank: 'DIAMOND',
    streak: 50,
    followers: [],
    following: [],
    bio: 'Professional swimmer',
    hasStory: true,
    VtCoinBalance: 3000,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '13',
    name: 'Deniz Arslan',
    username: 'denizarslan',
    avatar: 'https://i.pravatar.cc/150?u=deniz',
    location: 'Bursa',
    branch: 'Volleyball',
    level: 'Intermediate',
    xp: 2500,
    rank: 'GOLD II',
    streak: 8,
    followers: [],
    following: [],
    bio: 'Volleyball player',
    hasStory: true,
    VtCoinBalance: 400,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '14',
    name: 'Elif Aydın',
    username: 'elifaydin',
    avatar: 'https://i.pravatar.cc/150?u=elif',
    location: 'Konya',
    branch: 'MMA',
    level: 'Advanced',
    xp: 5500,
    rank: 'PLATINUM I',
    streak: 12,
    followers: [],
    following: [],
    bio: 'MMA fighter',
    hasStory: true,
    VtCoinBalance: 1200,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '15',
    name: 'Fatih Çetin',
    username: 'fatihcetin',
    avatar: 'https://i.pravatar.cc/150?u=fatih',
    location: 'Samsun',
    branch: 'Running',
    level: 'Intermediate',
    xp: 1800,
    rank: 'GOLD I',
    streak: 5,
    followers: [],
    following: [],
    bio: 'Runner',
    hasStory: true,
    VtCoinBalance: 300,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '16',
    name: 'Gizem Öztürk',
    username: 'gizemozturk',
    avatar: 'https://i.pravatar.cc/150?u=gizem',
    location: 'Adana',
    branch: 'Football',
    level: 'Beginner',
    xp: 200,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Football beginner',
    hasStory: true,
    VtCoinBalance: 50,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '17',
    name: 'Hakan Şen',
    username: 'hakansen',
    avatar: 'https://i.pravatar.cc/150?u=hakan',
    location: 'Trabzon',
    branch: 'Basketball',
    level: 'Intermediate',
    xp: 2200,
    rank: 'GOLD II',
    streak: 7,
    followers: [],
    following: [],
    bio: 'Basketball player',
    hasStory: true,
    VtCoinBalance: 450,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '18',
    name: 'İpek Kaya',
    username: 'ipekkaya',
    avatar: 'https://i.pravatar.cc/150?u=ipek',
    location: 'Mersin',
    branch: 'Tennis',
    level: 'Advanced',
    xp: 4000,
    rank: 'PLATINUM I',
    streak: 10,
    followers: [],
    following: [],
    bio: 'Tennis player',
    hasStory: true,
    VtCoinBalance: 900,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '19',
    name: 'Jale Demir',
    username: 'jaledemir',
    avatar: 'https://i.pravatar.cc/150?u=jale',
    location: 'Eskişehir',
    branch: 'Swimming',
    level: 'Intermediate',
    xp: 2800,
    rank: 'GOLD II',
    streak: 6,
    followers: [],
    following: [],
    bio: 'Swimmer',
    hasStory: true,
    VtCoinBalance: 500,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '20',
    name: 'Kerem Yıldırım',
    username: 'keremyildirim',
    avatar: 'https://i.pravatar.cc/150?u=kerem',
    location: 'Gaziantep',
    branch: 'Volleyball',
    level: 'Professional',
    xp: 7500,
    rank: 'DIAMOND',
    streak: 40,
    followers: [],
    following: [],
    bio: 'Professional volleyball player',
    hasStory: true,
    VtCoinBalance: 2500,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '21',
    name: 'Leyla Demir',
    username: 'leylademir',
    avatar: 'https://i.pravatar.cc/150?u=leyla',
    location: 'Ankara',
    branch: 'Tennis',
    level: 'Intermediate',
    xp: 1500,
    rank: 'GOLD I',
    streak: 4,
    followers: [],
    following: [],
    bio: 'Tennis lover',
    hasStory: true,
    VtCoinBalance: 250,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '22',
    name: 'Mert Arslan',
    username: 'mertarslan',
    avatar: 'https://i.pravatar.cc/150?u=mert',
    location: 'İstanbul',
    branch: 'Basketball',
    level: 'Beginner',
    xp: 300,
    rank: 'BRONZE',
    streak: 2,
    followers: [],
    following: [],
    bio: 'Basketball beginner',
    hasStory: true,
    VtCoinBalance: 80,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '23',
    name: 'Nilay Çetin',
    username: 'nilaycetin',
    avatar: 'https://i.pravatar.cc/150?u=nilay',
    location: 'İzmir',
    branch: 'Swimming',
    level: 'Advanced',
    xp: 4800,
    rank: 'PLATINUM II',
    streak: 20,
    followers: [],
    following: [],
    bio: 'Swimming pro',
    hasStory: true,
    VtCoinBalance: 1800,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '24',
    name: 'Okan Kaya',
    username: 'okankaya',
    avatar: 'https://i.pravatar.cc/150?u=okan',
    location: 'Bursa',
    branch: 'Football',
    level: 'Intermediate',
    xp: 2100,
    rank: 'GOLD II',
    streak: 9,
    followers: [],
    following: [],
    bio: 'Football fan',
    hasStory: true,
    VtCoinBalance: 400,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '25',
    name: 'Pelin Yıldız',
    username: 'pelinyildiz',
    avatar: 'https://i.pravatar.cc/150?u=pelin',
    location: 'Antalya',
    branch: 'Volleyball',
    level: 'Beginner',
    xp: 400,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Volleyball beginner',
    hasStory: true,
    VtCoinBalance: 120,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '26',
    name: 'Rıza Şen',
    username: 'rizasen',
    avatar: 'https://i.pravatar.cc/150?u=riza',
    location: 'Trabzon',
    branch: 'Running',
    level: 'Advanced',
    xp: 5200,
    rank: 'PLATINUM I',
    streak: 18,
    followers: [],
    following: [],
    bio: 'Marathon runner',
    hasStory: true,
    VtCoinBalance: 2000,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '27',
    name: 'Selin Demir',
    username: 'selindemir',
    avatar: 'https://i.pravatar.cc/150?u=selin',
    location: 'Mersin',
    branch: 'MMA',
    level: 'Intermediate',
    xp: 2900,
    rank: 'GOLD II',
    streak: 7,
    followers: [],
    following: [],
    bio: 'MMA enthusiast',
    hasStory: true,
    VtCoinBalance: 600,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '28',
    name: 'Tuna Kaya',
    username: 'tunakaya',
    avatar: 'https://i.pravatar.cc/150?u=tuna',
    location: 'Eskişehir',
    branch: 'Basketball',
    level: 'Professional',
    xp: 9000,
    rank: 'DIAMOND',
    streak: 60,
    followers: [],
    following: [],
    bio: 'Pro basketball player',
    hasStory: true,
    VtCoinBalance: 4000,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '29',
    name: 'Umut Yıldırım',
    username: 'umutyildirim',
    avatar: 'https://i.pravatar.cc/150?u=umut',
    location: 'Gaziantep',
    branch: 'Tennis',
    level: 'Intermediate',
    xp: 2400,
    rank: 'GOLD I',
    streak: 5,
    followers: [],
    following: [],
    bio: 'Tennis player',
    hasStory: true,
    VtCoinBalance: 550,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '30',
    name: 'Vildan Demir',
    username: 'vildandemir',
    avatar: 'https://i.pravatar.cc/150?u=vildan',
    location: 'Konya',
    branch: 'Swimming',
    level: 'Beginner',
    xp: 350,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Swimming beginner',
    hasStory: true,
    VtCoinBalance: 90,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '31',
    name: 'Ahmet Yılmaz',
    username: 'ahmetyilmaz',
    avatar: 'https://i.pravatar.cc/150?u=ahmet',
    location: 'İstanbul',
    branch: 'Football',
    level: 'Beginner',
    xp: 150,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Football beginner',
    VtCoinBalance: 50,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '32',
    name: 'Ayşe Demir',
    username: 'aysedemir',
    avatar: 'https://i.pravatar.cc/150?u=ayse2',
    location: 'Ankara',
    branch: 'Basketball',
    level: 'Intermediate',
    xp: 2000,
    rank: 'GOLD I',
    streak: 5,
    followers: [],
    following: [],
    bio: 'Basketball player',
    VtCoinBalance: 300,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '33',
    name: 'Mehmet Kaya',
    username: 'mehmetkaya',
    avatar: 'https://i.pravatar.cc/150?u=mehmet',
    location: 'İzmir',
    branch: 'Tennis',
    level: 'Advanced',
    xp: 4500,
    rank: 'PLATINUM I',
    streak: 12,
    followers: [],
    following: [],
    bio: 'Tennis player',
    VtCoinBalance: 1200,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '34',
    name: 'Fatma Çelik',
    username: 'fatmacelik',
    avatar: 'https://i.pravatar.cc/150?u=fatma',
    location: 'Bursa',
    branch: 'Swimming',
    level: 'Professional',
    xp: 7000,
    rank: 'DIAMOND',
    streak: 30,
    followers: [],
    following: [],
    bio: 'Pro swimmer',
    VtCoinBalance: 2500,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '35',
    name: 'Mustafa Şen',
    username: 'mustafasen',
    avatar: 'https://i.pravatar.cc/150?u=mustafa',
    location: 'Antalya',
    branch: 'Volleyball',
    level: 'Elite',
    xp: 9500,
    rank: 'MASTER',
    streak: 50,
    followers: [],
    following: [],
    bio: 'Elite volleyball player',
    VtCoinBalance: 5000,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '36',
    name: 'Zehra Arslan',
    username: 'zehraarslan',
    avatar: 'https://i.pravatar.cc/150?u=zehra',
    location: 'Konya',
    branch: 'MMA',
    level: 'Beginner',
    xp: 250,
    rank: 'BRONZE',
    streak: 2,
    followers: [],
    following: [],
    bio: 'MMA beginner',
    VtCoinBalance: 70,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '37',
    name: 'Hüseyin Aydın',
    username: 'huseyinaydin',
    avatar: 'https://i.pravatar.cc/150?u=huseyin',
    location: 'Samsun',
    branch: 'Running',
    level: 'Intermediate',
    xp: 1900,
    rank: 'GOLD II',
    streak: 6,
    followers: [],
    following: [],
    bio: 'Runner',
    VtCoinBalance: 350,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '38',
    name: 'Emine Çetin',
    username: 'eminecetin',
    avatar: 'https://i.pravatar.cc/150?u=emine',
    location: 'Adana',
    branch: 'Football',
    level: 'Advanced',
    xp: 5200,
    rank: 'PLATINUM II',
    streak: 15,
    followers: [],
    following: [],
    bio: 'Football player',
    VtCoinBalance: 1100,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '39',
    name: 'İbrahim Öztürk',
    username: 'ibrahimozturk',
    avatar: 'https://i.pravatar.cc/150?u=ibrahim',
    location: 'Trabzon',
    branch: 'Basketball',
    level: 'Professional',
    xp: 8200,
    rank: 'DIAMOND',
    streak: 40,
    followers: [],
    following: [],
    bio: 'Pro basketball player',
    VtCoinBalance: 3200,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '40',
    name: 'Hatice Demir',
    username: 'haticedemir',
    avatar: 'https://i.pravatar.cc/150?u=hatice',
    location: 'Mersin',
    branch: 'Tennis',
    level: 'Beginner',
    xp: 400,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Tennis learner',
    VtCoinBalance: 120,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '41',
    name: 'Ali Yılmaz',
    username: 'aliyilmaz',
    avatar: 'https://i.pravatar.cc/150?u=ali2',
    location: 'Eskişehir',
    branch: 'Swimming',
    level: 'Intermediate',
    xp: 2200,
    rank: 'GOLD I',
    streak: 7,
    followers: [],
    following: [],
    bio: 'Swimmer',
    VtCoinBalance: 450,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '42',
    name: 'Seda Kaya',
    username: 'sedakaya',
    avatar: 'https://i.pravatar.cc/150?u=seda',
    location: 'Gaziantep',
    branch: 'Volleyball',
    level: 'Advanced',
    xp: 4100,
    rank: 'PLATINUM I',
    streak: 11,
    followers: [],
    following: [],
    bio: 'Volleyball player',
    VtCoinBalance: 950,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '43',
    name: 'Murat Demir',
    username: 'muratdemir',
    avatar: 'https://i.pravatar.cc/150?u=murat',
    location: 'İstanbul',
    branch: 'MMA',
    level: 'Professional',
    xp: 7800,
    rank: 'DIAMOND',
    streak: 35,
    followers: [],
    following: [],
    bio: 'Pro MMA fighter',
    VtCoinBalance: 2800,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '44',
    name: 'Derya Yıldırım',
    username: 'deryayildirim',
    avatar: 'https://i.pravatar.cc/150?u=derya',
    location: 'Ankara',
    branch: 'Running',
    level: 'Beginner',
    xp: 300,
    rank: 'BRONZE',
    streak: 2,
    followers: [],
    following: [],
    bio: 'Runner',
    VtCoinBalance: 90,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '45',
    name: 'Cem Yıldız',
    username: 'cemyildiz',
    avatar: 'https://i.pravatar.cc/150?u=cem',
    location: 'İzmir',
    branch: 'Football',
    level: 'Intermediate',
    xp: 2500,
    rank: 'GOLD II',
    streak: 8,
    followers: [],
    following: [],
    bio: 'Football fan',
    VtCoinBalance: 500,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '46',
    name: 'Buse Korkmaz',
    username: 'busekorkmaz',
    avatar: 'https://i.pravatar.cc/150?u=buse',
    location: 'Antalya',
    branch: 'Basketball',
    level: 'Advanced',
    xp: 4900,
    rank: 'PLATINUM II',
    streak: 19,
    followers: [],
    following: [],
    bio: 'Basketball player',
    VtCoinBalance: 1900,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '47',
    name: 'Deniz Arslan',
    username: 'denizarslan2',
    avatar: 'https://i.pravatar.cc/150?u=deniz2',
    location: 'Bursa',
    branch: 'Tennis',
    level: 'Elite',
    xp: 9200,
    rank: 'MASTER',
    streak: 55,
    followers: [],
    following: [],
    bio: 'Elite tennis player',
    VtCoinBalance: 4500,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '48',
    name: 'Ece Aydın',
    username: 'eceaydin',
    avatar: 'https://i.pravatar.cc/150?u=ece',
    location: 'Konya',
    branch: 'Swimming',
    level: 'Intermediate',
    xp: 2700,
    rank: 'GOLD I',
    streak: 6,
    followers: [],
    following: [],
    bio: 'Swimmer',
    VtCoinBalance: 550,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '49',
    name: 'Furkan Çetin',
    username: 'furkancetin',
    avatar: 'https://i.pravatar.cc/150?u=furkan',
    location: 'Samsun',
    branch: 'Volleyball',
    level: 'Beginner',
    xp: 350,
    rank: 'BRONZE',
    streak: 1,
    followers: [],
    following: [],
    bio: 'Volleyball learner',
    VtCoinBalance: 110,
    transactions: [],
    savedPosts: [],
    role: 'user'
  },
  {
    id: '50',
    name: 'Gamze Şen',
    username: 'gamzesen',
    avatar: 'https://i.pravatar.cc/150?u=gamze',
    location: 'Adana',
    branch: 'MMA',
    level: 'Advanced',
    xp: 5100,
    rank: 'PLATINUM I',
    streak: 17,
    followers: [],
    following: [],
    bio: 'MMA fighter',
    VtCoinBalance: 1700,
    transactions: [],
    savedPosts: [],
    role: 'user'
  }
];

export const DEMO_POSTS: Post[] = [
  { id: 'p1', userId: '1', type: 'post', content: 'Great training session today! Feeling stronger than ever. #football #training', media: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80', likes: 45, comments: 12, timestamp: '2h ago' },
  { id: 'p2', userId: '2', type: 'poll', content: 'Who is the GOAT of basketball?', pollOptions: [{ text: 'Michael Jordan', votes: 120 }, { text: 'LeBron James', votes: 95 }, { text: 'Kobe Bryant', votes: 80 }], likes: 230, comments: 45, timestamp: '5h ago' },
  { id: 'p3', userId: '6', type: 'reel', content: 'Knockout training! 🥊', media: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-in-a-gym-31224-large.mp4', likes: 1200, comments: 89, timestamp: '1d ago' },
  { id: 'p4', userId: '3', type: 'post', content: 'Tennis match was intense today! 🎾', media: 'https://images.unsplash.com/photo-1595435064212-c4818826d730?auto=format&fit=crop&w=800&q=80', likes: 30, comments: 5, timestamp: '1d ago' },
  { id: 'p5', userId: '4', type: 'post', content: 'Swimming laps to clear my head. 🏊‍♂️', likes: 55, comments: 8, timestamp: '2d ago' },
  { id: 'p6', userId: '5', type: 'post', content: 'Volleyball practice is tough but fun!', likes: 20, comments: 2, timestamp: '2d ago' },
  { id: 'p7', userId: '7', type: 'post', content: 'Morning run in the park. 🏃‍♀️', media: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80', likes: 75, comments: 10, timestamp: '3d ago' },
  { id: 'p8', userId: '8', type: 'post', content: 'Tactical analysis session. ⚽', likes: 90, comments: 15, timestamp: '3d ago' },
  { id: 'p9', userId: '1', type: 'post', content: 'New gear day! 👟', media: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', likes: 150, comments: 25, timestamp: '4d ago' },
  { id: 'p10', userId: '2', type: 'post', content: 'Basketball court vibes. 🏀', media: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80', likes: 200, comments: 30, timestamp: '4d ago' },
  { id: 'p11', userId: '6', type: 'post', content: 'Recovery is key. 🧘‍♂️', likes: 110, comments: 12, timestamp: '5d ago' },
  { id: 'p12', userId: '3', type: 'post', content: 'Tournament preparation. 🎾', likes: 40, comments: 6, timestamp: '5d ago' },
  { id: 'p13', userId: '4', type: 'post', content: 'Water resistance training. 🏊‍♂️', likes: 65, comments: 9, timestamp: '6d ago' },
  { id: 'p14', userId: '5', type: 'post', content: 'Team bonding! 🏐', media: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80', likes: 35, comments: 4, timestamp: '6d ago' },
  { id: 'p15', userId: '7', type: 'post', content: 'Marathon training update. 🏃‍♀️', likes: 85, comments: 11, timestamp: '7d ago' },
  { id: 'p16', userId: '8', type: 'post', content: 'Football strategy meeting. ⚽', likes: 95, comments: 18, timestamp: '7d ago' },
  { id: 'p17', userId: '1', type: 'post', content: 'Hard work pays off. 🏆', likes: 300, comments: 50, timestamp: '1w ago' },
  { id: 'p18', userId: '2', type: 'post', content: 'Dunk contest practice. 🏀', media: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80', likes: 400, comments: 60, timestamp: '1w ago' },
  { id: 'p19', userId: '6', type: 'post', content: 'Sparring session. 🥊', likes: 250, comments: 35, timestamp: '1w ago' },
  { id: 'p20', userId: '3', type: 'post', content: 'Tennis court sunset. 🎾', media: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80', likes: 120, comments: 20, timestamp: '1w ago' },
];

export const DEMO_MATCHS: Match[] = [
  { 
    id: 'm1', 
    sport: 'Football', 
    teamA: { name: 'FC Wolves', logo: '🐺', score: 2 }, 
    teamB: { name: 'Red Stars', logo: '⭐', score: 1 }, 
    status: 'live', 
    minute: 67, 
    timestamp: 'Now',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    channel: 'beIN Sports 1'
  },
  { 
    id: 'm2', 
    sport: 'Basketball', 
    teamA: { name: 'Berlin Ballers', logo: '🏀', score: 78 }, 
    teamB: { name: 'München Bulls', logo: '🐂', score: 72 }, 
    status: 'live', 
    minute: 34, 
    timestamp: 'Now',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    channel: 'EuroLeague TV'
  },
  { 
    id: 'm3', 
    sport: 'Tennis', 
    teamA: { name: 'Nadal', logo: '🎾', score: 2 }, 
    teamB: { name: 'Federer', logo: '🎾', score: 1 }, 
    status: 'live', 
    timestamp: 'Now',
    image: 'https://images.unsplash.com/photo-1595435064212-c4818826d730?auto=format&fit=crop&w=800&q=80',
    channel: 'Tennis Channel'
  },
  { 
    id: 'm4', 
    sport: 'Volleyball', 
    teamA: { name: 'Eczacıbaşı', logo: '🏐', score: 2 }, 
    teamB: { name: 'Vakıfbank', logo: '🏐', score: 0 }, 
    status: 'live', 
    timestamp: 'Now',
    image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80',
    channel: 'TRT Spor'
  },
  { 
    id: 'm5', 
    sport: 'MMA', 
    teamA: { name: 'McGregor', logo: '🥊', score: 0 }, 
    teamB: { name: 'Poirier', logo: '🥊', score: 0 }, 
    status: 'upcoming', 
    timestamp: '22:00',
    image: 'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&w=800&q=80',
    channel: 'S Sport'
  },
  { 
    id: 'm6', 
    sport: 'Football', 
    teamA: { name: 'Real Madrid', logo: '👑', score: 0 }, 
    teamB: { name: 'Barcelona', logo: '🔵', score: 0 }, 
    status: 'upcoming', 
    timestamp: '21:00',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80',
    channel: 'D-Smart'
  },
];

export const DEMO_COURTS: Court[] = [
  {
    id: 'c1',
    name: 'NeonPitch Arena',
    location: 'İstanbul',
    lat: 41.0082,
    lng: 28.9784,
    price: 120,
    currency: 'VtC',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    occupancy: 45,
    sport: 'Football',
    description: 'Modern football pitch with high-quality artificial grass and neon lighting.',
    maxPlayers: 14,
    positions: {
      'GK-A': { available: true }, 'LB-A': { available: true }, 'CB-A': { available: true }, 'RB-A': { available: true }, 'CM-A': { available: false }, 'ST-A': { available: true }, 'LW-A': { available: true },
      'GK-B': { available: true }, 'LB-B': { available: true }, 'CB-B': { available: true }, 'RB-B': { available: true }, 'CM-B': { available: true }, 'ST-B': { available: true }, 'RW-B': { available: false }
    }
  },
  {
    id: 'c2',
    name: 'Sky Padel Club',
    location: 'Berlin',
    lat: 52.5200,
    lng: 13.4050,
    price: 45,
    currency: 'VtC',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80',
    occupancy: 68,
    sport: 'Tennis',
    description: 'Premium tennis and padel courts with panoramic city views.',
    maxPlayers: 4,
    positions: {
      'Player 1 - Team A': { available: true },
      'Player 2 - Team A': { available: true },
      'Player 1 - Team B': { available: true },
      'Player 2 - Team B': { available: false }
    }
  },
  {
    id: 'c3',
    name: 'HoopDreams Center',
    location: 'New York',
    lat: 40.7128,
    lng: -74.0060,
    price: 80,
    currency: 'VtC',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1544919982-b61976f0ba43?auto=format&fit=crop&w=800&q=80',
    occupancy: 30,
    sport: 'Basketball',
    description: 'Indoor professional basketball courts with hardwood floors.',
    maxPlayers: 10,
    positions: {
      'PG-A': { available: true }, 'SG-A': { available: true }, 'SF-A': { available: true }, 'PF-A': { available: false }, 'C-A': { available: true },
      'PG-B': { available: true }, 'SG-B': { available: true }, 'SF-B': { available: true }, 'PF-B': { available: true }, 'C-B': { available: true }
    }
  },
  {
    id: 'c4',
    name: 'AquaElite Pool',
    location: 'London',
    lat: 51.5074,
    lng: -0.1278,
    price: 35,
    currency: 'VtC',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1530549387631-afb16881127e?auto=format&fit=crop&w=800&q=80',
    occupancy: 20,
    sport: 'Swimming',
    description: 'Olympic-sized swimming pool with temperature control.',
    maxPlayers: 8,
    positions: {
      'Lane 1': { available: true },
      'Lane 2': { available: true },
      'Lane 3': { available: false },
      'Lane 4': { available: true }
    }
  },
  {
    id: 'c5',
    name: 'IronFist Gym',
    location: 'Las Vegas',
    lat: 36.1699,
    lng: -115.1398,
    price: 150,
    currency: 'VtC',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&w=800&q=80',
    occupancy: 55,
    sport: 'MMA',
    description: 'Professional MMA training facility with octagons and heavy bags.',
    maxPlayers: 2,
    positions: {
      'Octagon 1': { available: true },
      'Octagon 2': { available: false },
      'Heavy Bag 1': { available: true },
      'Heavy Bag 2': { available: true }
    }
  },
  {
    id: 'c6',
    name: 'VoleyPark Arena',
    location: 'Ankara',
    lat: 39.9334,
    lng: 32.8597,
    price: 60,
    currency: 'VtC',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80',
    occupancy: 40,
    sport: 'Volleyball',
    description: 'Professional indoor volleyball courts with high ceilings.',
    maxPlayers: 12,
    positions: {
      'Setter': { available: true },
      'Outside Hitter': { available: true },
      'Opposite': { available: true },
      'Middle Blocker': { available: false },
      'Libero': { available: true }
    }
  }
];

import tr from '@/locales/tr.json';
import en from '@/locales/en.json';
import de from '@/locales/de.json';
import ar from '@/locales/ar.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import ru from '@/locales/ru.json';
import zh from '@/locales/zh.json';

export type LanguageCode = 'TR' | 'EN' | 'DE' | 'AR' | 'ES' | 'FR' | 'RU' | 'ZH';

export const LANGUAGES: Record<LanguageCode, any> = {
  TR: tr,
  EN: en,
  DE: de,
  AR: ar,
  ES: es,
  FR: fr,
  RU: ru,
  ZH: zh
};
