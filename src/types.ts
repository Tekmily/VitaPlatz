export type SportBranch = 
  | 'Football' | 'Cricket' | 'Basketball' | 'Hockey' | 'Tennis' | 'Volleyball' 
  | 'Table Tennis' | 'Badminton' | 'Baseball' | 'Rugby' | 'Golf' | 'American Football' 
  | 'Athletics' | 'Swimming' | 'Fitness' | 'Cycling' | 'Amateur Football' | 'Padel' 
  | 'Club Tennis' | 'Street Basketball' | 'Beach Volleyball' | 'Club Badminton' 
  | 'Club Table Tennis' | 'Squash' | 'Handball' | 'Boxing' | 'Judo' | 'Taekwondo' 
  | 'Karate' | 'Wrestling' | 'Weightlifting' | 'Rowing' | 'Canoeing' | 'Sailing' 
  | 'Triathlon' | 'Archery' | 'Shooting' | 'Skateboarding' | 'Climbing' | 'Surfing' 
  | 'Figure Skating' | 'Speed Skating' | 'Curling' | 'Snowboarding' | 'Alpine Skiing' 
  | 'Cross-country Skiing' | 'MMA' | 'Running' | 'Other';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional' | 'Elite';
export type Rank = 'BRONZE' | 'SILVER' | 'GOLD I' | 'GOLD II' | 'PLATINUM I' | 'PLATINUM II' | 'DIAMOND' | 'MASTER';

export interface MateGroup {
  id: string;
  name: string;
  branch: SportBranch;
  userIds: string[];
}

export type BusinessRole = 
  | 'ClubManager' 
  | 'FacilityManager' 
  | 'EventManager' 
  | 'Sponsor' 
  | 'MarketingManager' 
  | 'Finance' 
  | 'SportsAgency' 
  | 'FederationManager';

export type UserRole = 
  | 'Athlete' 
  | 'Coach' 
  | 'Referee' 
  | 'Scout' 
  | 'Physiotherapist' 
  | 'Doctor' 
  | 'Nutritionist' 
  | 'Psychologist' 
  | 'PerformanceAnalyst' 
  | 'PersonalTrainer' 
  | 'Fan';

export type MediaRole = 
  | 'Commentator' 
  | 'Journalist' 
  | 'Photographer';

export type SuperAdminRole = 'SuperAdmin';

export type AppRole = BusinessRole | UserRole | MediaRole | SuperAdminRole;

export type PanelType = 'SuperAdminPanel' | 'BusinessAdminPanel' | 'UserPanel' | 'MediaPanel';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  cover?: string;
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
  selectedBranches?: SportBranch[];
  lookingForMates?: { branch: SportBranch; isEnabled: boolean }[];
  hasStory?: boolean;
  VtCoinBalance: number; // Renamed from walletBalance
  transactions: Transaction[]; // Added
  savedPosts: string[]; // Added
  role: 'user' | 'admin' | 'owner';
  appRole?: AppRole;
  panelType?: PanelType;
  accountRole?: string;
  sportRole?: string;
  extraDetails?: Record<string, any>;
  mateGroups?: MateGroup[];
  scoutStats?: ScoutStats;
}

export interface ScoutStats {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  overall: number;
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
  gifts: number;
  reposts: number;
  views?: number;
  timestamp: string;
  storyShares?: { count: number; users: { id: string; name: string; avatar: string }[] };
  repostedBy?: string[]; // Array of user IDs who reposted
  likedBy?: string[]; // Array of user IDs who liked
  isRepost?: boolean;
  originalPostId?: string;
  originalAuthorId?: string;
  pollOptions?: { text: string; votes: number }[];
  eventDetails?: { date: string; location: string; attendees: number };
  isMVP?: boolean;
  isPinned?: boolean;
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
  slotDuration?: number; // in minutes, e.g., 45
  pricePerPosition?: number;
  positions: {
    [key: string]: {
      available: boolean;
      priceModifier?: number;
      userId?: string; // Current occupant if not available
    };
  };
}

export interface Booking {
  id: string;
  courtId: string;
  userId: string; // The player
  bookedByUserId?: string; // The payer
  date: string;
  time: string;
  position: string;
  status: 'confirmed' | 'cancelled' | 'suspended';
  price: number;
  bookingCode: string;
  createdAt: string;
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
  chemistryScore?: number; // 0-100
}

export const DEMO_TEAMS: Team[] = [
  { id: 't1', name: 'FC Wolves', logo: '🐺', members: 24, wins: 45, points: 1200, xp: 8500, branch: 'Football', bio: 'Elite football club based in Istanbul.', chemistryScore: 92 },
  { id: 't2', name: 'Berlin Ballers', logo: '🏀', members: 12, wins: 32, points: 850, xp: 6200, branch: 'Basketball', bio: 'Street basketball legends from Berlin.', chemistryScore: 78 },
  { id: 't3', name: 'Ankara Aces', logo: '🎾', members: 8, wins: 15, points: 400, xp: 3100, branch: 'Tennis', bio: 'Professional tennis academy.', chemistryScore: 65 },
  { id: 't4', name: 'London Lions', logo: '🦁', members: 20, wins: 28, points: 700, xp: 5500, branch: 'Football', bio: 'Strong football team from London.' },
  { id: 't5', name: 'Tokyo Titans', logo: '⚔️', members: 15, wins: 20, points: 600, xp: 4800, branch: 'MMA', bio: 'Elite MMA fighters from Tokyo.' },
  { id: 't6', name: 'Paris Pacers', logo: '🏃', members: 10, wins: 10, points: 300, xp: 2500, branch: 'Running', bio: 'Professional running club.' },
  { id: 't7', name: 'Rome Raiders', logo: '🏐', members: 14, wins: 25, points: 750, xp: 5800, branch: 'Volleyball', bio: 'Volleyball team from Rome.' },
  { id: 't8', name: 'Madrid Masters', logo: '🎾', members: 6, wins: 18, points: 500, xp: 4000, branch: 'Tennis', bio: 'Elite tennis masters.' },
  { id: 't9', name: 'New York Nets', logo: '🏀', members: 11, wins: 30, points: 900, xp: 6500, branch: 'Basketball', bio: 'Urban basketball team.' },
  { id: 't10', name: 'Sydney Sharks', logo: '🦈', members: 18, wins: 22, points: 650, xp: 5000, branch: 'Swimming', bio: 'Professional swimming club.' },
  { id: 't11', name: 'Cairo Kings', logo: '👑', members: 22, wins: 26, points: 720, xp: 5600, branch: 'Football', bio: 'Football royalty from Cairo.' },
  { id: 't12', name: 'Toronto Tigers', logo: '🐅', members: 13, wins: 19, points: 550, xp: 4200, branch: 'MMA', bio: 'Fierce MMA fighters.' },
  { id: 't13', name: 'Dubai Dashers', logo: '⚡', members: 9, wins: 12, points: 350, xp: 2800, branch: 'Running', bio: 'Fast runners from Dubai.' },
  { id: 't14', name: 'Rio Rebels', logo: '🏐', members: 16, wins: 24, points: 700, xp: 5400, branch: 'Volleyball', bio: 'Rebellious volleyball team.' },
  { id: 't15', name: 'Moscow Meteors', logo: '☄️', members: 7, wins: 16, points: 450, xp: 3500, branch: 'Tennis', bio: 'Fast-paced tennis players.' },
  { id: 't16', name: 'Seoul Stars', logo: '⭐', members: 12, wins: 28, points: 800, xp: 6000, branch: 'Basketball', bio: 'Star basketball players.' },
  { id: 't17', name: 'Cape Town Currents', logo: '🌊', members: 19, wins: 21, points: 600, xp: 4600, branch: 'Swimming', bio: 'Swimming club from Cape Town.' },
  { id: 't18', name: 'Mumbai Monarchs', logo: '🏰', members: 25, wins: 27, points: 750, xp: 5900, branch: 'Football', bio: 'Football monarchs from Mumbai.' },
  { id: 't19', name: 'Chicago Champs', logo: '🏆', members: 14, wins: 35, points: 950, xp: 7000, branch: 'Basketball', bio: 'Championship basketball team.' },
  { id: 't20', name: 'Athens Athletes', logo: '🏛️', members: 10, wins: 14, points: 400, xp: 3200, branch: 'Running', bio: 'Athletes from Athens.' },
];

export const DEMO_USERS: User[] = [
  {
    id: 'superadmin',
    name: 'Super Admin',
    username: 'superadmin',
    avatar: 'https://i.pravatar.cc/150?u=superadmin',
    location: 'Global',
    branch: 'Other',
    level: 'Elite',
    xp: 99999,
    rank: 'MASTER',
    streak: 999,
    followers: [],
    following: [],
    bio: 'System Super Administrator',
    isVerified: true,
    VtCoinBalance: 999999,
    transactions: [],
    savedPosts: [],
    role: 'admin',
    appRole: 'SuperAdmin',
    panelType: 'SuperAdminPanel'
  },
  {
    id: 'clubmanager',
    name: 'Club Manager',
    username: 'clubmanager',
    avatar: 'https://i.pravatar.cc/150?u=clubmanager',
    location: 'London, UK',
    branch: 'Football',
    level: 'Professional',
    xp: 5000,
    rank: 'DIAMOND',
    streak: 100,
    followers: [],
    following: [],
    bio: 'Manager of FC Wolves',
    isVerified: true,
    VtCoinBalance: 50000,
    transactions: [],
    savedPosts: [],
    role: 'owner',
    appRole: 'ClubManager',
    panelType: 'BusinessAdminPanel'
  },
  {
    id: 'facilitymanager',
    name: 'Facility Manager',
    username: 'facilitymanager',
    avatar: 'https://i.pravatar.cc/150?u=facilitymanager',
    location: 'Berlin, DE',
    branch: 'Basketball',
    level: 'Advanced',
    xp: 3000,
    rank: 'PLATINUM I',
    streak: 50,
    followers: [],
    following: [],
    bio: 'Manager of Berlin Sports Arena',
    isVerified: true,
    VtCoinBalance: 25000,
    transactions: [],
    savedPosts: [],
    role: 'owner',
    appRole: 'FacilityManager',
    panelType: 'BusinessAdminPanel'
  },
  {
    id: 'eventmanager',
    name: 'Event Manager',
    username: 'eventmanager',
    avatar: 'https://i.pravatar.cc/150?u=eventmanager',
    location: 'Paris, FR',
    branch: 'Tennis',
    level: 'Advanced',
    xp: 4000,
    rank: 'PLATINUM II',
    streak: 60,
    followers: [],
    following: [],
    bio: 'Organizer of Grand Slam Tournaments',
    isVerified: true,
    VtCoinBalance: 30000,
    transactions: [],
    savedPosts: [],
    role: 'owner',
    appRole: 'EventManager',
    panelType: 'BusinessAdminPanel'
  },
  {
    id: 'sponsor',
    name: 'Sponsor',
    username: 'sponsor',
    avatar: 'https://i.pravatar.cc/150?u=sponsor',
    location: 'New York, US',
    branch: 'Other',
    level: 'Elite',
    xp: 10000,
    rank: 'MASTER',
    streak: 200,
    followers: [],
    following: [],
    bio: 'Global Sports Sponsor',
    isVerified: true,
    VtCoinBalance: 1000000,
    transactions: [],
    savedPosts: [],
    role: 'owner',
    appRole: 'Sponsor',
    panelType: 'BusinessAdminPanel'
  },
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
    lookingForMates: [{ branch: 'Football', isEnabled: true }],
    VtCoinBalance: 8500,
    transactions: [
      { id: 'tx1', type: 'booking', amount: -150, description: 'Kort 1 Rezervasyonu', timestamp: new Date(Date.now() - 86400000).toISOString() },
      { id: 'tx2', type: 'deposit', amount: 5000, description: 'Bakiye Yükleme', timestamp: new Date(Date.now() - 172800000).toISOString() },
      { id: 'tx3', type: 'withdrawal', amount: -500, description: 'Para Çekme', timestamp: new Date(Date.now() - 259200000).toISOString() },
    ],
    savedPosts: [],
    role: 'admin',
    scoutStats: {
      pace: 92,
      shooting: 88,
      passing: 85,
      dribbling: 90,
      defending: 45,
      physical: 78,
      overall: 89
    }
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
    lookingForMates: [{ branch: 'Basketball', isEnabled: true }],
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
    lookingForMates: [{ branch: 'Tennis', isEnabled: true }],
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
  { id: 'p1', userId: '1', type: 'post', content: 'Great training session today! Feeling stronger than ever. #football #training', media: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80', likes: 45, comments: 12, gifts: 5, reposts: 3, views: 1200, timestamp: '2h ago', storyShares: { count: 5, users: [{ id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }, { id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }] }, repostedBy: ['2', '3', '4'] },
  { id: 'p2', userId: '2', type: 'poll', content: 'Who is the GOAT of basketball?', pollOptions: [{ text: 'Michael Jordan', votes: 120 }, { text: 'LeBron James', votes: 95 }, { text: 'Kobe Bryant', votes: 80 }], likes: 230, comments: 45, gifts: 12, reposts: 15, views: 5400, timestamp: '5h ago', storyShares: { count: 12, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }, { id: '4', name: 'Can Yılmaz', avatar: 'https://i.pravatar.cc/150?u=can' }] }, repostedBy: ['1', '5', '6'] },
  { id: 'p3', userId: '6', type: 'reel', content: 'Knockout training! 🥊', media: 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-in-a-gym-31224-large.mp4', likes: 1200, comments: 89, gifts: 45, reposts: 120, views: 15000, timestamp: '1d ago', storyShares: { count: 45, users: [{ id: '5', name: 'Zeynep Demir', avatar: 'https://i.pravatar.cc/150?u=zeynep' }, { id: '7', name: 'Burak Şahin', avatar: 'https://i.pravatar.cc/150?u=burak' }, { id: '8', name: 'Elif Çelik', avatar: 'https://i.pravatar.cc/150?u=elif' }] }, repostedBy: ['2', '3'] },
  { id: 'p4', userId: '3', type: 'post', content: 'Tennis match was intense today! 🎾', media: 'https://images.unsplash.com/photo-1595435064212-c4818826d730?auto=format&fit=crop&w=800&q=80', likes: 30, comments: 5, gifts: 2, reposts: 1, views: 800, timestamp: '1d ago', storyShares: { count: 2, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }] }, repostedBy: ['4'] },
  { id: 'p5', userId: '4', type: 'post', content: 'Swimming laps to clear my head. 🏊‍♂️', likes: 55, comments: 8, gifts: 3, reposts: 0, views: 1100, timestamp: '2d ago', storyShares: { count: 1, users: [{ id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }] } },
  { id: 'p6', userId: '5', type: 'post', content: 'Volleyball practice is tough but fun!', likes: 20, comments: 2, gifts: 1, reposts: 0, views: 400, timestamp: '2d ago', storyShares: { count: 0, users: [] } },
  { id: 'p7', userId: '7', type: 'post', content: 'Morning run in the park. 🏃‍♀️', media: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80', likes: 75, comments: 10, gifts: 4, reposts: 2, views: 2200, timestamp: '3d ago', storyShares: { count: 8, users: [{ id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }, { id: '4', name: 'Can Yılmaz', avatar: 'https://i.pravatar.cc/150?u=can' }] }, repostedBy: ['1', '2'] },
  { id: 'p8', userId: '8', type: 'post', content: 'Tactical analysis session. ⚽', likes: 90, comments: 15, gifts: 6, reposts: 5, views: 3100, timestamp: '3d ago', storyShares: { count: 15, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }, { id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }] }, repostedBy: ['3', '4', '5'] },
  { id: 'p9', userId: '1', type: 'post', content: 'New gear day! 👟', media: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', likes: 150, comments: 25, gifts: 10, reposts: 8, views: 4500, timestamp: '4d ago', storyShares: { count: 22, users: [{ id: '5', name: 'Zeynep Demir', avatar: 'https://i.pravatar.cc/150?u=zeynep' }, { id: '6', name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }] }, repostedBy: ['2', '7', '8'] },
  { id: 'p10', userId: '2', type: 'post', content: 'Basketball court vibes. 🏀', media: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80', likes: 200, comments: 30, gifts: 15, reposts: 12, views: 6000, timestamp: '4d ago', storyShares: { count: 35, users: [{ id: '7', name: 'Burak Şahin', avatar: 'https://i.pravatar.cc/150?u=burak' }, { id: '8', name: 'Elif Çelik', avatar: 'https://i.pravatar.cc/150?u=elif' }, { id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }] }, repostedBy: ['1', '4', '5', '6'] },
  { id: 'p11', userId: '6', type: 'post', content: 'Recovery is key. 🧘‍♂️', likes: 110, comments: 12, gifts: 8, reposts: 2, views: 2800, timestamp: '5d ago', storyShares: { count: 4, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }] }, repostedBy: ['2'] },
  { id: 'p12', userId: '3', type: 'post', content: 'Tournament preparation. 🎾', likes: 40, comments: 6, gifts: 3, reposts: 1, views: 950, timestamp: '5d ago', storyShares: { count: 3, users: [{ id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }] }, repostedBy: ['1'] },
  { id: 'p13', userId: '4', type: 'post', content: 'Water resistance training. 🏊‍♂️', likes: 65, comments: 9, gifts: 5, reposts: 3, views: 1600, timestamp: '6d ago', storyShares: { count: 7, users: [{ id: '5', name: 'Zeynep Demir', avatar: 'https://i.pravatar.cc/150?u=zeynep' }] }, repostedBy: ['1', '2'] },
  { id: 'p14', userId: '5', type: 'post', content: 'Team bonding! 🏐', media: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80', likes: 35, comments: 4, gifts: 2, reposts: 0, views: 850, timestamp: '6d ago', storyShares: { count: 1, users: [{ id: '8', name: 'Elif Çelik', avatar: 'https://i.pravatar.cc/150?u=elif' }] } },
  { id: 'p15', userId: '7', type: 'post', content: 'Marathon training update. 🏃‍♀️', likes: 85, comments: 11, gifts: 4, reposts: 4, views: 2400, timestamp: '7d ago', storyShares: { count: 9, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }, { id: '6', name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }] }, repostedBy: ['2', '3'] },
  { id: 'p16', userId: '8', type: 'post', content: 'Football strategy meeting. ⚽', likes: 95, comments: 18, gifts: 7, reposts: 6, views: 3200, timestamp: '7d ago', storyShares: { count: 14, users: [{ id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }, { id: '4', name: 'Can Yılmaz', avatar: 'https://i.pravatar.cc/150?u=can' }] }, repostedBy: ['1', '2', '5'] },
  { id: 'p17', userId: '1', type: 'post', content: 'Hard work pays off. 🏆', likes: 300, comments: 50, gifts: 25, reposts: 45, views: 8500, timestamp: '1w ago', storyShares: { count: 55, users: [{ id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }, { id: '5', name: 'Zeynep Demir', avatar: 'https://i.pravatar.cc/150?u=zeynep' }, { id: '7', name: 'Burak Şahin', avatar: 'https://i.pravatar.cc/150?u=burak' }] }, repostedBy: ['2', '3', '4', '5', '6'] },
  { id: 'p18', userId: '2', type: 'post', content: 'Dunk contest practice. 🏀', media: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80', likes: 400, comments: 60, gifts: 35, reposts: 65, views: 12000, timestamp: '1w ago', storyShares: { count: 80, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }, { id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }, { id: '8', name: 'Elif Çelik', avatar: 'https://i.pravatar.cc/150?u=elif' }] }, repostedBy: ['1', '3', '4', '5', '6', '7'] },
  { id: 'p19', userId: '6', type: 'post', content: 'Sparring session. 🥊', likes: 250, comments: 35, gifts: 20, reposts: 18, views: 7200, timestamp: '1w ago', storyShares: { count: 42, users: [{ id: '4', name: 'Can Yılmaz', avatar: 'https://i.pravatar.cc/150?u=can' }, { id: '5', name: 'Zeynep Demir', avatar: 'https://i.pravatar.cc/150?u=zeynep' }] }, repostedBy: ['1', '2'] },
  { id: 'p20', userId: '3', type: 'post', content: 'Tennis court sunset. 🎾', media: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80', likes: 120, comments: 20, gifts: 10, reposts: 12, views: 3500, timestamp: '1w ago', storyShares: { count: 18, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }, { id: '7', name: 'Burak Şahin', avatar: 'https://i.pravatar.cc/150?u=burak' }] }, repostedBy: ['1', '2'] },
  { id: 'p21', userId: '1', type: 'post', content: 'Padel is the new addiction! 🎾 #padel #sport', media: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80', likes: 88, comments: 14, gifts: 6, reposts: 4, views: 2100, timestamp: '1h ago', storyShares: { count: 12, users: [{ id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }, { id: '8', name: 'Elif Çelik', avatar: 'https://i.pravatar.cc/150?u=elif' }] }, repostedBy: ['2', '3'] },
  { id: 'p22', userId: '2', type: 'post', content: 'Cricket nets today. 🏏 #cricket #nets', media: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80', likes: 112, comments: 19, gifts: 9, reposts: 7, views: 3400, timestamp: '3h ago', storyShares: { count: 16, users: [{ id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }, { id: '6', name: 'Ahmet Yılmaz', avatar: 'https://i.pravatar.cc/150?u=ahmet' }] }, repostedBy: ['1', '4'] },
  { id: 'p23', userId: '4', type: 'post', content: 'Morning laps at the pool. 🏊‍♂️ #swimming #fitness', media: 'https://images.unsplash.com/photo-1530541930197-ff16ac968b0e?auto=format&fit=crop&w=800&q=80', likes: 67, comments: 8, gifts: 4, reposts: 2, views: 1800, timestamp: '4h ago', storyShares: { count: 5, users: [{ id: '1', name: 'Yusuf TEKMIL', avatar: 'https://i.pravatar.cc/150?u=yusuf' }] }, repostedBy: ['1'] },
  { id: 'p24', userId: '6', type: 'post', content: 'MMA sparring was tough! 🥊 #mma #training', media: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80', likes: 340, comments: 42, gifts: 28, reposts: 35, views: 9800, timestamp: '5h ago', storyShares: { count: 65, users: [{ id: '2', name: 'Ali Öztürk', avatar: 'https://i.pravatar.cc/150?u=ali' }, { id: '5', name: 'Zeynep Demir', avatar: 'https://i.pravatar.cc/150?u=zeynep' }, { id: '7', name: 'Burak Şahin', avatar: 'https://i.pravatar.cc/150?u=burak' }] }, repostedBy: ['1', '2', '3', '4', '5'] },
  { id: 'p25', userId: '7', type: 'post', content: 'New PB on the 10k! 🏃‍♀️ #running #pb', media: 'https://images.unsplash.com/photo-1552674605-db6ffd4faceb?auto=format&fit=crop&w=800&q=80', likes: 156, comments: 22, gifts: 12, reposts: 18, views: 4200, timestamp: '6h ago', storyShares: { count: 24, users: [{ id: '3', name: 'Sude Kaya', avatar: 'https://i.pravatar.cc/150?u=sude' }, { id: '4', name: 'Can Yılmaz', avatar: 'https://i.pravatar.cc/150?u=can' }, { id: '8', name: 'Elif Çelik', avatar: 'https://i.pravatar.cc/150?u=elif' }] }, repostedBy: ['1', '2', '3'] },
  { id: 'p26', userId: '1', type: 'reel', content: 'Yeni Padel Kortumuz Açıldı! 🎾 Muhteşem zemin ve ışıklandırma ile gece maçları bir başka. #padel #facility #sports', media: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80', likes: 850, comments: 45, gifts: 15, reposts: 120, views: 12500, timestamp: 'Now', isMVP: true, repostedBy: ['2', '3', '4', '5'] },
  { id: 'p27', userId: '3', type: 'post', content: 'Morning yoga session to start the day right. 🧘‍♀️ #yoga #wellness', media: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80', likes: 92, comments: 14, gifts: 5, reposts: 2, views: 1500, timestamp: '1h ago', repostedBy: ['1'] },
  { id: 'p28', userId: '5', type: 'post', content: 'Beach volleyball tournament this weekend! Who is coming? 🏐🏖️', media: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=800&q=80', likes: 210, comments: 35, gifts: 12, reposts: 25, views: 4200, timestamp: '3h ago', repostedBy: ['1', '2', '3'] },
  { id: 'p29', userId: '8', type: 'post', content: 'Analyzing last night\'s match. Some great tactical moves! ⚽📈', media: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80', likes: 145, comments: 22, gifts: 8, reposts: 12, views: 3800, timestamp: '6h ago', repostedBy: ['1', '4'] },
  { id: 'p30', userId: '2', type: 'post', content: 'Late night hoops. The grind never stops. 🏀🌙', media: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80', likes: 178, comments: 28, gifts: 10, reposts: 15, views: 4500, timestamp: '8h ago', repostedBy: ['1', '3', '5'] },
  { id: 'p31', userId: '4', type: 'post', content: 'New personal record in deadlift! 🏋️‍♂️ 200kg club! #gym #powerlifting', likes: 450, comments: 55, gifts: 30, reposts: 20, views: 8000, timestamp: '10h ago', repostedBy: ['1', '2', '6'] },
  { id: 'p32', userId: '6', type: 'post', content: 'Boxing is 90% mental. 🧠🥊 #boxing #mindset', likes: 320, comments: 25, gifts: 15, reposts: 10, views: 5000, timestamp: '12h ago', repostedBy: ['3', '5'] },
  { id: 'p33', userId: '7', type: 'post', content: 'Trail running in the mountains. The view is worth the climb! ⛰️🏃‍♀️', media: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80', likes: 280, comments: 30, gifts: 12, reposts: 8, views: 4200, timestamp: '14h ago', repostedBy: ['1', '4'] },
  { id: 'p34', userId: '1', type: 'post', content: 'Padel tournament finals tomorrow! Wish us luck. 🎾🏆', likes: 190, comments: 40, gifts: 20, reposts: 15, views: 3500, timestamp: '16h ago', repostedBy: ['2', '3', '5'] },
  { id: 'p35', userId: '3', type: 'post', content: 'Tennis drills for better footwork. 🎾👟', media: 'https://images.unsplash.com/photo-1595435064212-c4818826d730?auto=format&fit=crop&w=800&q=80', likes: 110, comments: 15, gifts: 5, reposts: 4, views: 2000, timestamp: '18h ago', repostedBy: ['1', '6'] },
  { id: 'p36', userId: '5', type: 'post', content: 'Volleyball team dinner! 🏐🍕 #teamwork', likes: 150, comments: 20, gifts: 8, reposts: 5, views: 2500, timestamp: '20h ago', repostedBy: ['2', '4'] },
  { id: 'p37', userId: '8', type: 'post', content: 'Football scouting trip. Looking for the next star! ⚽👀', likes: 230, comments: 35, gifts: 15, reposts: 12, views: 4800, timestamp: '22h ago', repostedBy: ['1', '3', '7'] },
  { id: 'p38', userId: '2', type: 'post', content: 'Basketball shooting practice. 1000 shots a day. 🏀🔥', likes: 310, comments: 45, gifts: 25, reposts: 18, views: 6200, timestamp: '1d ago', repostedBy: ['1', '4', '5'] },
  { id: 'p39', userId: '4', type: 'post', content: 'Swimming technique analysis. Every second counts. 🏊‍♂️⏱️', likes: 140, comments: 18, gifts: 10, reposts: 6, views: 2800, timestamp: '1d ago', repostedBy: ['2', '6'] },
  { id: 'p40', userId: '6', type: 'post', content: 'MMA conditioning is no joke. 🥊💦', likes: 420, comments: 50, gifts: 35, reposts: 25, views: 9500, timestamp: '1d ago', repostedBy: ['1', '3', '5', '7'] },
  { id: 'p41', userId: '7', type: 'post', content: 'Running in the rain. No excuses! 🏃‍♀️🌧️', likes: 180, comments: 22, gifts: 12, reposts: 10, views: 3400, timestamp: '2d ago', repostedBy: ['1', '4'] },
  { id: 'p42', userId: '1', type: 'post', content: 'Padel court maintenance. Keeping it pro! 🎾🧹', likes: 95, comments: 12, gifts: 5, reposts: 3, views: 1800, timestamp: '2d ago', repostedBy: ['2', '3'] },
  { id: 'p43', userId: '3', type: 'post', content: 'Tennis racket restringing. Ready for the match! 🎾🧵', likes: 75, comments: 10, gifts: 4, reposts: 2, views: 1500, timestamp: '2d ago', repostedBy: ['1', '5'] },
  { id: 'p44', userId: '5', type: 'post', content: 'Volleyball jump training. Reaching new heights! 🏐🚀', likes: 210, comments: 28, gifts: 15, reposts: 12, views: 4100, timestamp: '3d ago', repostedBy: ['2', '4', '6'] },
  { id: 'p45', userId: '8', type: 'post', content: 'Football tactics board. Planning the win. ⚽📋', likes: 165, comments: 24, gifts: 12, reposts: 8, views: 3200, timestamp: '3d ago', repostedBy: ['1', '3', '7'] },
  { id: 'p46', userId: '2', type: 'post', content: 'Basketball defensive drills. Defense wins championships! 🏀🛡️', likes: 280, comments: 38, gifts: 20, reposts: 14, views: 5500, timestamp: '3d ago', repostedBy: ['1', '4', '5'] },
  { id: 'p47', userId: '4', type: 'post', content: 'Swimming recovery session. Ice baths are cold! 🏊‍♂️❄️', likes: 125, comments: 15, gifts: 8, reposts: 5, views: 2400, timestamp: '4d ago', repostedBy: ['2', '6'] },
  { id: 'p48', userId: '6', type: 'post', content: 'MMA grappling session. Technique over strength. 🥊🥋', likes: 380, comments: 45, gifts: 30, reposts: 22, views: 8200, timestamp: '4d ago', repostedBy: ['1', '3', '5', '7'] },
  { id: 'p49', userId: '7', type: 'post', content: 'Running nutrition. Fueling for the marathon. 🏃‍♀️🍌', likes: 155, comments: 20, gifts: 10, reposts: 7, views: 3100, timestamp: '4d ago', repostedBy: ['1', '4'] },
  { id: 'p50', userId: '1', type: 'post', content: 'Padel community is growing! 🎾🤝 #padelfamily', likes: 240, comments: 32, gifts: 18, reposts: 12, views: 4500, timestamp: '5d ago', repostedBy: ['2', '3', '5', '6'] },
];

export const DEMO_MATCHS: Match[] = [
  { id: 'm1', sport: 'Football', teamA: { name: 'FC Wolves', logo: '🐺', score: 2 }, teamB: { name: 'Red Stars', logo: '⭐', score: 1 }, status: 'live', minute: 67, timestamp: 'Now', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80', channel: 'beIN Sports 1' },
  { id: 'm2', sport: 'Basketball', teamA: { name: 'Berlin Ballers', logo: '🏀', score: 88 }, teamB: { name: 'City Hoops', logo: '🏙️', score: 92 }, status: 'live', minute: 34, timestamp: 'Now', image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80', channel: 'S Sport' },
  { id: 'm3', sport: 'Tennis', teamA: { name: 'Ankara Aces', logo: '🎾', score: 1 }, teamB: { name: 'Izmir Nets', logo: '🕸️', score: 0 }, status: 'upcoming', timestamp: '18:00', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80' },
  { id: 'm4', sport: 'Cricket', teamA: { name: 'Mumbai Monarchs', logo: '🏰', score: 145 }, teamB: { name: 'Sydney Sharks', logo: '🦈', score: 142 }, status: 'finished', timestamp: 'Yesterday', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80' },
  { id: 'm5', sport: 'Rugby', teamA: { name: 'London Lions', logo: '🦁', score: 12 }, teamB: { name: 'Paris Pacers', logo: '🏃', score: 15 }, status: 'finished', timestamp: 'Yesterday', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80' },
  { id: 'm6', sport: 'American Football', teamA: { name: 'Chicago Champs', logo: '🏆', score: 24 }, teamB: { name: 'New York Nets', logo: '🏀', score: 21 }, status: 'finished', timestamp: '2 days ago', image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&w=800&q=80' },
  { id: 'm7', sport: 'Golf', teamA: { name: 'Tiger Woods', logo: '⛳', score: -4 }, teamB: { name: 'Rory McIlroy', logo: '⛳', score: -2 }, status: 'finished', timestamp: '3 days ago', image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80' },
  { id: 'm8', sport: 'Boxing', teamA: { name: 'Mike Tyson', logo: '🥊', score: 0 }, teamB: { name: 'Evander Holyfield', logo: '🥊', score: 0 }, status: 'upcoming', timestamp: '22:00', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80' },
  { id: 'm9', sport: 'Padel', teamA: { name: 'Padel Pro A', logo: '🎾', score: 2 }, teamB: { name: 'Padel Pro B', logo: '🎾', score: 1 }, status: 'live', minute: 45, timestamp: 'Now', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80' },
  { id: 'm10', sport: 'Volleyball', teamA: { name: 'Rio Rebels', logo: '🏐', score: 2 }, teamB: { name: 'Moscow Meteors', logo: '☄️', score: 0 }, status: 'live', minute: 15, timestamp: 'Now', image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=800&q=80' },
  { id: 'm11', sport: 'Football', teamA: { name: 'Mumbai Monarchs', logo: '🏰', score: 1 }, teamB: { name: 'Chicago Champs', logo: '🏆', score: 0 }, status: 'upcoming', timestamp: '15:00', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80' },
  { id: 'm12', sport: 'Basketball', teamA: { name: 'Athens Athletes', logo: '🏛️', score: 85 }, teamB: { name: 'FC Wolves', logo: '🐺', score: 89 }, status: 'upcoming', timestamp: '16:00', image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80' },
  { id: 'm13', sport: 'Tennis', teamA: { name: 'Berlin Ballers', logo: '🏀', score: 0 }, teamB: { name: 'Ankara Aces', logo: '🎾', score: 0 }, status: 'upcoming', timestamp: '17:00', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80' },
  { id: 'm14', sport: 'Football', teamA: { name: 'London Lions', logo: '🦁', score: 2 }, teamB: { name: 'Tokyo Titans', logo: '⚔️', score: 2 }, status: 'upcoming', timestamp: '19:00', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80' },
  { id: 'm15', sport: 'MMA', teamA: { name: 'Paris Pacers', logo: '🏃', score: 0 }, teamB: { name: 'Rome Raiders', logo: '🏐', score: 0 }, status: 'upcoming', timestamp: '20:00', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80' },
  { id: 'm16', sport: 'Football', teamA: { name: 'Madrid Masters', logo: '🎾', score: 1 }, teamB: { name: 'New York Nets', logo: '🏀', score: 0 }, status: 'finished', timestamp: '3 days ago', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80' },
  { id: 'm17', sport: 'Basketball', teamA: { name: 'Sydney Sharks', logo: '🦈', score: 95 }, teamB: { name: 'Cairo Kings', logo: '👑', score: 90 }, status: 'finished', timestamp: '3 days ago', image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80' },
  { id: 'm18', sport: 'Tennis', teamA: { name: 'Toronto Tigers', logo: '🐅', score: 1 }, teamB: { name: 'Dubai Dashers', logo: '⚡', score: 2 }, status: 'finished', timestamp: '4 days ago', image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80' },
  { id: 'm19', sport: 'Football', teamA: { name: 'Rio Rebels', logo: '🏐', score: 0 }, teamB: { name: 'Moscow Meteors', logo: '☄️', score: 1 }, status: 'upcoming', timestamp: '21:00', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80' },
  { id: 'm20', sport: 'MMA', teamA: { name: 'Seoul Stars', logo: '⭐', score: 0 }, teamB: { name: 'Cape Town Currents', logo: '🌊', score: 0 }, status: 'upcoming', timestamp: '22:00', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80' },
];

export const DEMO_COURTS: Court[] = [
  { id: 'c1', name: 'NeonPitch Arena', location: 'İstanbul', lat: 41.0082, lng: 28.9784, price: 120, currency: 'VtC', rating: 4.8, image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80', occupancy: 45, sport: 'Football', description: 'Modern football pitch.', maxPlayers: 14, slotDuration: 45, pricePerPosition: 10, positions: { 'GK-A': { available: true }, 'CB-A': { available: false }, 'LB-A': { available: true }, 'RB-A': { available: true }, 'CM-A': { available: false }, 'LW-A': { available: true }, 'RW-A': { available: true }, 'ST-A': { available: true }, 'GK-B': { available: true }, 'CB-B': { available: true }, 'LB-B': { available: false }, 'RB-B': { available: true }, 'CM-B': { available: true }, 'LW-B': { available: true }, 'RW-B': { available: false }, 'ST-B': { available: true } } },
  { id: 'c2', name: 'Hoops Haven', location: 'İstanbul', lat: 41.0122, lng: 28.9760, price: 100, currency: 'VtC', rating: 4.5, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80', occupancy: 60, sport: 'Basketball', description: 'Indoor basketball court.', maxPlayers: 10, slotDuration: 45, pricePerPosition: 15, positions: { 'PG-A': { available: true }, 'SG-A': { available: false }, 'PF-A': { available: true }, 'PG-B': { available: true }, 'SG-B': { available: true }, 'PF-B': { available: false } } },
  { id: 'c3', name: 'Ace Court', location: 'Ankara', lat: 39.9334, lng: 32.8597, price: 150, currency: 'VtC', rating: 4.9, image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80', occupancy: 30, sport: 'Tennis', description: 'Professional tennis court.', maxPlayers: 4, slotDuration: 45, pricePerPosition: 40, positions: { 'P1-A': { available: true }, 'P2-A': { available: false }, 'P1-B': { available: true }, 'P2-B': { available: true } } },
  { id: 'c4', name: 'Padel Point', location: 'İzmir', lat: 38.4237, lng: 27.1428, price: 180, currency: 'VtC', rating: 4.7, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80', occupancy: 20, sport: 'Padel', description: 'Premium padel court.', maxPlayers: 4, slotDuration: 45, pricePerPosition: 45, positions: { 'P1-A': { available: true }, 'P2-A': { available: true }, 'P1-B': { available: true }, 'P2-B': { available: true } } },
  { id: 'c5', name: 'Iron Gym', location: 'İstanbul', lat: 41.0082, lng: 28.9784, price: 50, currency: 'VtC', rating: 4.6, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80', occupancy: 80, sport: 'Fitness', description: 'Fully equipped gym.', maxPlayers: 50, slotDuration: 45, pricePerPosition: 5, positions: { 'Bench': { available: true }, 'Rack': { available: false } } },
  { id: 'c6', name: 'Aqua Center', location: 'Antalya', lat: 36.8969, lng: 30.7133, price: 80, currency: 'VtC', rating: 4.8, image: 'https://images.unsplash.com/photo-1530541930197-ff16ac968b0e?auto=format&fit=crop&w=800&q=80', occupancy: 40, sport: 'Swimming', description: 'Olympic pool.', maxPlayers: 10, slotDuration: 45, pricePerPosition: 10, positions: { 'LANE-1': { available: true }, 'LANE-2': { available: true }, 'LANE-3': { available: true }, 'LANE-4': { available: true }, 'LANE-5': { available: true }, 'LANE-6': { available: true } } },
  { id: 'c7', name: 'Boxing Ring', location: 'Bursa', lat: 40.1885, lng: 29.0610, price: 120, currency: 'VtC', rating: 4.5, image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80', occupancy: 10, sport: 'Boxing', description: 'Professional boxing ring.', maxPlayers: 2, slotDuration: 45, pricePerPosition: 60, positions: { 'RED': { available: true }, 'BLUE': { available: true } } },
  { id: 'c8', name: 'Golf Greens', location: 'Muğla', lat: 37.0344, lng: 27.4305, price: 300, currency: 'VtC', rating: 4.9, image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80', occupancy: 15, sport: 'Golf', description: '18-hole golf course.', maxPlayers: 4, slotDuration: 45, pricePerPosition: 75, positions: { 'Tee1': { available: true } } },
  { id: 'c9', name: 'Table Tennis Club', location: 'Eskişehir', lat: 39.7767, lng: 30.5206, price: 40, currency: 'VtC', rating: 4.4, image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=800&q=80', occupancy: 25, sport: 'Table Tennis', description: 'Indoor table tennis.', maxPlayers: 4, slotDuration: 45, pricePerPosition: 10, positions: { 'P1': { available: true }, 'P2': { available: true } } },
  { id: 'c10', name: 'Cricket Ground', location: 'London', lat: 51.5074, lng: -0.1278, price: 250, currency: 'VtC', rating: 4.7, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80', occupancy: 50, sport: 'Cricket', description: 'Historical cricket ground.', maxPlayers: 22, slotDuration: 45, pricePerPosition: 15, positions: { 'WK': { available: true }, 'SL': { available: true }, 'GU': { available: true }, 'CO': { available: true }, 'MI': { available: true }, 'BO': { available: true } } },
  { id: 'c11', name: 'Cairo Pitch', location: 'Cairo', lat: 30.0444, lng: 31.2357, price: 110, currency: 'VtC', rating: 4.5, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80', occupancy: 40, sport: 'Football', description: 'Outdoor football pitch.', maxPlayers: 14, slotDuration: 45, pricePerPosition: 10, positions: { 'GK-A': { available: true }, 'ST-A': { available: true }, 'GK-B': { available: true }, 'ST-B': { available: true } } },
  { id: 'c12', name: 'Toronto Dojo', location: 'Toronto', lat: 43.6532, lng: -79.3832, price: 170, currency: 'VtC', rating: 4.6, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80', occupancy: 30, sport: 'MMA', description: 'MMA training center.', maxPlayers: 2, slotDuration: 45, pricePerPosition: 85, positions: { 'RED': { available: true }, 'BLUE': { available: true } } },
  { id: 'c13', name: 'Dubai Track', location: 'Dubai', lat: 25.2048, lng: 55.2708, price: 100, currency: 'VtC', rating: 4.4, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4faceb?auto=format&fit=crop&w=800&q=80', occupancy: 15, sport: 'Running', description: 'Athletic track.', maxPlayers: 20, slotDuration: 45, pricePerPosition: 5, positions: { 'Lane1': { available: true }, 'Lane2': { available: true } } },
  { id: 'c14', name: 'Rio Court', location: 'Rio', lat: -22.9068, lng: -43.1729, price: 120, currency: 'VtC', rating: 4.3, image: 'https://images.unsplash.com/photo-1554068865-24ce3e1325fe?auto=format&fit=crop&w=800&q=80', occupancy: 30, sport: 'Volleyball', description: 'Indoor volleyball court.', maxPlayers: 12, slotDuration: 45, pricePerPosition: 10, positions: { 'LF-A': { available: true }, 'MF-A': { available: true }, 'LB-A': { available: true }, 'MB-A': { available: true }, 'LF-B': { available: true }, 'MF-B': { available: true }, 'LB-B': { available: true }, 'MB-B': { available: true } } },
  { id: 'c15', name: 'Moscow Court', location: 'Moscow', lat: 55.7558, lng: 37.6173, price: 140, currency: 'VtC', rating: 4.5, image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80', occupancy: 20, sport: 'Tennis', description: 'Outdoor tennis court.', maxPlayers: 4, slotDuration: 45, pricePerPosition: 35, positions: { 'P1-A': { available: true }, 'P2-A': { available: true }, 'P1-B': { available: true }, 'P2-B': { available: true } } },
  { id: 'c16', name: 'Seoul Court', location: 'Seoul', lat: 37.5665, lng: 126.9780, price: 150, currency: 'VtC', rating: 4.7, image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80', occupancy: 50, sport: 'Basketball', description: 'Street basketball court.', maxPlayers: 10, slotDuration: 45, pricePerPosition: 15, positions: { 'PG-A': { available: true }, 'SG-A': { available: true }, 'PF-A': { available: true }, 'PG-B': { available: true }, 'SG-B': { available: true }, 'PF-B': { available: true } } },
  { id: 'c17', name: 'Cape Town Pool', location: 'Cape Town', lat: -33.9249, lng: 18.4241, price: 130, currency: 'VtC', rating: 4.8, image: 'https://images.unsplash.com/photo-1530541930197-ff16ac968b0e?auto=format&fit=crop&w=800&q=80', occupancy: 40, sport: 'Swimming', description: 'Olympic swimming pool.', maxPlayers: 8, slotDuration: 45, pricePerPosition: 20, positions: { 'LANE-1': { available: true }, 'LANE-2': { available: true } } },
  { id: 'c18', name: 'Mumbai Pitch', location: 'Mumbai', lat: 19.0760, lng: 72.8777, price: 100, currency: 'VtC', rating: 4.4, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80', occupancy: 35, sport: 'Football', description: 'Outdoor football pitch.', maxPlayers: 14, slotDuration: 45, pricePerPosition: 10, positions: { 'GK-A': { available: true }, 'ST-A': { available: true }, 'GK-B': { available: true }, 'ST-B': { available: true } } },
  { id: 'c19', name: 'Chicago Court', location: 'Chicago', lat: 41.8781, lng: -87.6298, price: 170, currency: 'VtC', rating: 4.8, image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80', occupancy: 60, sport: 'Basketball', description: 'Street basketball court.', maxPlayers: 10, slotDuration: 45, pricePerPosition: 17, positions: { 'PG-A': { available: true }, 'SG-A': { available: true }, 'PF-A': { available: true }, 'PG-B': { available: true }, 'SG-B': { available: true }, 'PF-B': { available: true } } },
  { id: 'c20', name: 'Athens Track', location: 'Athens', lat: 37.9838, lng: 23.7275, price: 80, currency: 'VtC', rating: 4.2, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4faceb?auto=format&fit=crop&w=800&q=80', occupancy: 10, sport: 'Running', description: 'Athletic track.', maxPlayers: 20, slotDuration: 45, pricePerPosition: 4, positions: { 'Lane1': { available: true }, 'Lane2': { available: true } } },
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
