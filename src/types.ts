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
    location: 'İstanbul',
    branch: 'Football',
    level: 'Advanced',
    xp: 4820,
    rank: 'PLATINUM I',
    streak: 12,
    followers: [],
    following: [],
    bio: 'Elite Footballer | Tech Enthusiast',
    isVerified: true,
    hasStory: true,
    VtCoinBalance: 4250,
    transactions: [],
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
  }
];

export const DEMO_POSTS: Post[] = [
  {
    id: 'p1',
    userId: '1',
    type: 'post',
    content: 'Great training session today! Feeling stronger than ever. #football #training',
    media: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    likes: 45,
    comments: 12,
    timestamp: '2h ago'
  },
  {
    id: 'p2',
    userId: '2',
    type: 'poll',
    content: 'Who is the GOAT of basketball?',
    pollOptions: [
      { text: 'Michael Jordan', votes: 120 },
      { text: 'LeBron James', votes: 95 },
      { text: 'Kobe Bryant', votes: 80 }
    ],
    likes: 230,
    comments: 45,
    timestamp: '5h ago'
  },
  {
    id: 'p3',
    userId: '6',
    type: 'reel',
    content: 'Knockout training! 🥊',
    media: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-in-a-gym-31224-large.mp4',
    likes: 1200,
    comments: 89,
    timestamp: '1d ago'
  }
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
