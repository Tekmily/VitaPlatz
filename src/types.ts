/**
 * PURPOSE:
 * Uygulama genelinde kullanılan tüm TypeScript arayüzlerini (interfaces), tipleri (types)
 * ve demo (mock) verileri barındırır.
 * 
 * WHY:
 * Veri yapılarının tutarlı olmasını sağlamak, tip güvenliği (type safety) sunmak ve
 * backend entegrasyonu öncesinde UI bileşenlerini test edebilmek için gereklidir.
 * 
 * HOW:
 * - `User`, `Post`, `Match`, `Court` gibi temel veri modelleri tanımlanır.
 * - `DEMO_USERS`, `DEMO_POSTS` gibi sabitler ile sahte veriler oluşturulur.
 * 
 * CONTEXT:
 * Tüm bileşenler, servisler ve context dosyaları tarafından içe aktarılarak (import) kullanılır.
 */

// Integrity variables
(window as any)._VITA_T = 'T';
(window as any)._VITA_E = 'E';

/**
 * PURPOSE:
 * Uygulamada desteklenen tüm spor branşlarını tanımlar.
 */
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

/**
 * PURPOSE:
 * Kullanıcıların veya oyuncuların yetenek seviyelerini tanımlar.
 */
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional' | 'Elite';

/**
 * PURPOSE:
 * Oyunlaştırma (Gamification) sistemi için kullanıcı rütbelerini tanımlar.
 */
export type Rank = 'BRONZE' | 'SILVER' | 'GOLD I' | 'GOLD II' | 'PLATINUM I' | 'PLATINUM II' | 'DIAMOND' | 'MASTER';

/**
 * PURPOSE:
 * Kullanıcıların birlikte spor yapmak için oluşturdukları arkadaş gruplarını temsil eder.
 */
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

/**
 * PURPOSE:
 * Kullanıcının rolüne göre hangi yönetim paneline erişebileceğini belirler.
 */
export type PanelType = 'SuperAdminPanel' | 'BusinessAdminPanel' | 'UserPanel' | 'MediaPanel';

/**
 * PURPOSE:
 * Sistemdeki temel kullanıcı modelini tanımlar.
 * Profil bilgileri, oyunlaştırma verileri, cüzdan (VtCoin) ve roller bu yapıda tutulur.
 */
export type UserType = 'user' | 'creator' | 'club' | 'facility' | 'verified';

export interface BaseUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  cover?: string;
  coverPosition?: { x: number; y: number };
  location: string;
  bio: string;
  userType?: UserType;
  isVerified?: boolean;
  followers: string[];
  following: string[];
  createdAt?: string;
}

export interface UserAthlete extends BaseUser {
  userType: 'user';
  branch: SportBranch;
  level: SkillLevel;
  xp: number;
  rank: Rank;
  streak: number;
  VtCoinBalance: number;
  scoutStats?: ScoutStats;
  healthData?: HealthData;
}

export interface UserCreator extends BaseUser {
  userType: 'creator';
  contentPreferences: string[];
  engagementMetrics: { views: number; likes: number; shares: number };
}

export interface UserClub extends BaseUser {
  userType: 'club';
  teamMembers: string[];
  achievements: string[];
  history: string;
}

export interface UserFacility extends BaseUser {
  userType: 'facility';
  facilities: string[];
  pricing: any;
  locationDetails: { lat: number; lng: number };
}

export interface User extends BaseUser {
  userType?: UserType;
  createdAt?: string;
  branch?: SportBranch;
  level?: SkillLevel;
  xp?: number;
  rank?: Rank;
  streak?: number;
  VtCoinBalance?: number;
  scoutStats?: ScoutStats;
  healthData?: HealthData;
  role?: 'user' | 'admin' | 'owner';
  appRole?: AppRole;
  panelType?: PanelType;
  selectedBranches?: SportBranch[];
  lookingForMates?: { 
    branch: SportBranch; 
    isEnabled: boolean;
    preferences?: {
      level: SkillLevel;
      gender: string;
      ageRange: string;
    };
  }[];
  followedClubs?: string[];
  clubMemberships?: { clubId: string; status: 'joined' | 'pending' }[];
  savedPosts?: string[];
  mateGroups?: MateGroup[];
  hasStory?: boolean;
  isLive?: boolean;
  viewerCount?: number;
  sportRole?: string;
  accountRole?: string;
  extraDetails?: Record<string, string>;
  transactions?: any[];
  reviews?: any[];
  trustScore?: number | TrustScore;
}


export interface Message {
  id: string;
  text: string;
  sender: string;
  receiverId?: string;
  timestamp: string;
  isRead: boolean;
  action?: MessageAction;
  type?: 'text' | 'voice' | 'system' | 'scout';
  audioFilter?: 'none' | 'stadium' | 'fans' | 'referee';
}

export type MessageAction = 
  | { type: 'change-position'; bookingId: string; courtId: string; oldPosition: string; oldPrice: number }
  | { type: 'match-invite'; matchId: string; courtId: string; time: string }
  | { type: 'challenge'; challengeType: '1v1' | 'skill'; branch: SportBranch; status: 'pending' | 'accepted' | 'declined' }
  | { type: 'poll'; pollType: 'mvp' | 'fairplay'; options: { userId: string; name: string; votes: number }[]; status: 'active' | 'finished' }
  | { type: 'tactical-board'; imageData: string };

export interface Chat {
  id: string | number;
  name: string;
  type: 'direct' | 'group' | 'match';
  lastMsg: string;
  time: string;
  unread: number;
  avatar: string;
  isTemporary?: boolean;
  matchId?: string;
  trustScore?: number;
}
export interface ExploreComment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: string;
}

export interface ExplorePost {
  id: string;
  type: 'photo' | 'video' | 'text';
  sport: any;
  image?: string;
  videoUrl?: string;
  content?: string;
  title: string;
  likes: number;
  comments: ExploreComment[];
  isLiked?: boolean;
}

export interface UserReview {
  id: string;
  reviewerId: string;
  targetUserId: string;
  rating: number;
  comment: string;
  tags: string[];
  timestamp: string;
  isDeletedByTarget?: boolean;
}

export interface TrustScore {
  score: number;
  badge: 'Düşük Güven' | 'Orta Seviye' | 'Güvenilir Kullanıcı' | 'Çok Güvenilir';
  reviewCount: number;
  averageRating: number;
}

export interface HealthData {
  steps: number;
  calories: number;
  activeMinutes: number;
  lastSync: string;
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
  type: 'post' | 'reel' | 'poll' | 'event' | 'longVideo';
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
  predictions?: { userId: string; teamA: number; teamB: number }[];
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
  isFullyBookedToday?: boolean;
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

export interface Club {
  id: string;
  name: string;
  logo: string;
  members: number;
  wins: number;
  points: number;
  xp: number;
  branch: SportBranch;
  bio: string;
  isVerified?: boolean;
  joinStatus?: 'none' | 'pending' | 'joined';
  chemistryScore?: number; // 0-100
}

export const DEMO_CLUBS: Club[] = Array.from({ length: 100 }).map((_, i) => {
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
    panelType: 'SuperAdminPanel',
    followedClubs: [],
    clubMemberships: []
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
    panelType: 'BusinessAdminPanel',
    followedClubs: [],
    clubMemberships: []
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
    panelType: 'BusinessAdminPanel',
    followedClubs: [],
    clubMemberships: []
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
    panelType: 'BusinessAdminPanel',
    followedClubs: [],
    clubMemberships: []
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
    panelType: 'BusinessAdminPanel',
    followedClubs: [],
    clubMemberships: []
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
    },
    followedClubs: [],
    clubMemberships: []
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
  },
  ...Array.from({ length: 50 }).map((_, i) => {
    const sport = ['Football', 'Basketball', 'Tennis', 'Volleyball', 'Padel', 'Table Tennis'][i % 6] as SportBranch;
    return {
      id: `mate-seeker-${i}`,
      name: `Oyuncu ${i + 1}`,
      username: `oyuncu${i + 1}`,
      avatar: `https://i.pravatar.cc/150?u=mate-seeker-${i}`,
      location: ['Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa'][i % 5],
      branch: sport,
      level: ['Beginner', 'Intermediate', 'Advanced', 'Professional'][i % 4] as any,
      xp: 1000 + i * 10,
      rank: 'GOLD I',
      streak: 5,
      followers: [],
      following: [],
      bio: `${sport} oynamayı seviyorum. Takım arkadaşı arıyorum!`,
      VtCoinBalance: 500,
      transactions: [],
      savedPosts: [],
      role: 'user',
      lookingForMates: [
        {
          branch: sport,
          isEnabled: true,
          preferences: {
            level: ['Beginner', 'Intermediate', 'Advanced', 'Professional'][i % 4] as any,
            gender: 'Any',
            ageRange: '18-35'
          }
        }
      ]
    } as User;
  })
];

export const DEMO_POSTS: Post[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = ['Football', 'Cricket', 'Basketball', 'Hockey', 'Tennis', 'Volleyball', 'Table Tennis', 'Badminton', 'Baseball', 'Rugby', 'Golf', 'American Football', 'Athletics', 'Swimming', 'Fitness', 'Cycling', 'Amateur Football', 'Padel', 'Club Tennis', 'Street Basketball', 'Beach Volleyball', 'Club Badminton', 'Club Table Tennis', 'Squash', 'Handball', 'Boxing', 'Judo', 'Taekwondo', 'Karate', 'Wrestling', 'Weightlifting', 'Rowing', 'Canoeing', 'Sailing', 'Triathlon', 'Archery', 'Shooting', 'Skateboarding', 'Climbing', 'Surfing', 'Figure Skating', 'Speed Skating', 'Curling', 'Snowboarding', 'Alpine Skiing', 'Cross-country Skiing', 'MMA', 'Running', 'Other'][i % 49];
  const isReel = i % 5 === 0;
  const isTextOnly = i % 4 === 0 && !isReel;
  
  return {
    id: `p${i + 1}`,
    userId: `${(i % 8) + 1}`,
    type: isReel ? 'reel' : 'post',
    content: isTextOnly ? `Bugün ${sport} antrenmanım harika geçti! Yeni taktikler denedik ve takım uyumumuz mükemmeldi. Yarınki maça hazırız! 💪🔥 #${sport.replace(/\s+/g, '').toLowerCase()} #training` : `Amazing ${sport} action! 🏆 #sports #${sport.replace(/\s+/g, '').toLowerCase()}`,
    media: isTextOnly ? undefined : (isReel ? 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' : 'https://images.unsplash.com/photo-1518605368461-1e1252220a4c?auto=format&fit=crop&w=800&q=80'),
    likes: 1000 + (i * 700) % 5000000,
    comments: 100 + (i * 50) % 50000,
    gifts: i % 20,
    reposts: 10 + (i * 30) % 30000,
    views: 10000 + (i * 1300) % 100000000,
    timestamp: `${(i % 24) + 1}h ago`,
    repostedBy: i % 3 === 0 ? ['1', '2'] : []
  };
});

export const DEMO_MATCHS: Match[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = ['Football', 'Cricket', 'Basketball', 'Hockey', 'Tennis', 'Volleyball', 'Table Tennis', 'Badminton', 'Baseball', 'Rugby', 'Golf', 'American Football', 'Athletics', 'Swimming', 'Fitness', 'Cycling', 'Amateur Football', 'Padel', 'Club Tennis', 'Street Basketball', 'Beach Volleyball', 'Club Badminton', 'Club Table Tennis', 'Squash', 'Handball', 'Boxing', 'Judo', 'Taekwondo', 'Karate', 'Wrestling', 'Weightlifting', 'Rowing', 'Canoeing', 'Sailing', 'Triathlon', 'Archery', 'Shooting', 'Skateboarding', 'Climbing', 'Surfing', 'Figure Skating', 'Speed Skating', 'Curling', 'Snowboarding', 'Alpine Skiing', 'Cross-country Skiing', 'MMA', 'Running', 'Other'][i % 49];
  const status = i % 3 === 0 ? 'live' : (i % 2 === 0 ? 'upcoming' : 'finished');
  return {
    id: `m${i + 1}`,
    sport: sport as any,
    teamA: { name: `${sport} Team A`, logo: '🛡️', score: i % 5 },
    teamB: { name: `${sport} Team B`, logo: '⚔️', score: (i + 2) % 5 },
    status: status as any,
    minute: status === 'live' ? (i * 7) % 90 : undefined,
    timestamp: status === 'live' ? 'Now' : (status === 'upcoming' ? 'Tomorrow' : 'Yesterday'),
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    channel: i % 4 === 0 ? 'beIN Sports' : undefined
  };
});

export const DEMO_COURTS: Court[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = ['Football', 'Cricket', 'Basketball', 'Hockey', 'Tennis', 'Volleyball', 'Table Tennis', 'Badminton', 'Baseball', 'Rugby', 'Golf', 'American Football', 'Athletics', 'Swimming', 'Fitness', 'Cycling', 'Amateur Football', 'Padel', 'Club Tennis', 'Street Basketball', 'Beach Volleyball', 'Club Badminton', 'Club Table Tennis', 'Squash', 'Handball', 'Boxing', 'Judo', 'Taekwondo', 'Karate', 'Wrestling', 'Weightlifting', 'Rowing', 'Canoeing', 'Sailing', 'Triathlon', 'Archery', 'Shooting', 'Skateboarding', 'Climbing', 'Surfing', 'Figure Skating', 'Speed Skating', 'Curling', 'Snowboarding', 'Alpine Skiing', 'Cross-country Skiing', 'MMA', 'Running', 'Other'][i % 49];
  
  let maxPlayers = 10;
  let positions: Record<string, { available: boolean; role?: string; userId?: string }> = {};
  
  if (sport === 'Football' || sport === 'Amateur Football') {
    maxPlayers = 14;
    const roles = ['Kaleci', 'Kaleci', 'Defans', 'Defans', 'Defans', 'Defans', 'Orta Saha', 'Orta Saha', 'Orta Saha', 'Orta Saha', 'Forvet', 'Forvet', 'Forvet', 'Forvet'];
    roles.forEach((r, idx) => {
        const available = (i+idx) % 4 === 0;
        positions[`P${idx+1}`] = { 
          available: available, 
          role: r,
          userId: !available ? `${(idx % 12) + 2}` : undefined 
        };
    });
  } else if (sport === 'Basketball' || sport === 'Street Basketball') {
    maxPlayers = 10;
    const roles = ['Oyun Kurucu', 'Oyun Kurucu', 'Şutör Gard', 'Şutör Gard', 'Kısa Forvet', 'Kısa Forvet', 'Uzun Forvet', 'Uzun Forvet', 'Pivot', 'Pivot'];
    roles.forEach((r, idx) => {
        const available = (i+idx) % 3 === 0;
        positions[`P${idx+1}`] = { 
          available: available, 
          role: r,
          userId: !available ? `${(idx % 12) + 2}` : undefined 
        };
    });
  } else if (sport === 'Tennis' || sport === 'Padel') {
    maxPlayers = 4;
    const roles = ['Oyuncu 1', 'Oyuncu 2', 'Oyuncu 3', 'Oyuncu 4'];
    roles.forEach((r, idx) => {
        const available = (i+idx) % 2 === 0;
        positions[`P${idx+1}`] = { 
          available: available, 
          role: r,
          userId: !available ? `${(idx % 12) + 2}` : undefined 
        };
    });
  } else {
    maxPlayers = 8 + (i % 6);
    for(let j=0; j<maxPlayers; j++) {
        const available = (i+j) % 3 === 0;
        positions[`P${j+1}`] = { 
          available: available, 
          role: `Oyuncu ${j+1}`,
          userId: !available ? `${(j % 12) + 2}` : undefined 
        };
    }
  }

  const isFullyBookedToday = i % 13 === 0;

  if (isFullyBookedToday && positions) {
      Object.keys(positions).forEach((k, idx) => {
        positions[k].available = false;
        positions[k].userId = idx === 0 ? '1' : `${(idx % 48) + 2}`;
      });
  }

  if (i % 7 === 0 && !isFullyBookedToday && positions) {
      Object.keys(positions).forEach((k, idx) => {
        positions[k].available = false;
        // User 1(Yusuf) is in every 7th court's team
        positions[k].userId = idx === 0 ? '1' : `${(idx % 48) + 2}`;
      });
  }
  if (i % 11 === 0 && !isFullyBookedToday && positions) {
      Object.keys(positions).forEach(k => positions[k].available = true);
  }

  // İlk 5 saha (Flash Deals gibi yerler için) 1-2 kişilik mantıklı "Eksik Kadrolar" olsun.
  if (i < 5 && !isFullyBookedToday && positions) {
      Object.keys(positions).forEach(k => positions[k].available = false);
      const keys = Object.keys(positions);
      if (keys.length > 0) {
        positions[keys[0]].available = true; // Her zaman 1. pozisyon boş
        if (maxPlayers > 4 && keys.length > (maxPlayers > 8 ? 8 : 3)) positions[keys[maxPlayers > 8 ? 8 : 3]].available = true;
      }
  }

  return {
    id: `c${i + 1}`,
    name: `${sport} Arena ${i + 1}`,
    location: ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa'][i % 5],
    lat: 41.0082 + (i * 0.01),
    lng: 28.9784 + (i * 0.01),
    price: 50 + (i % 10) * 10,
    currency: 'VtC',
    rating: 4 + (i % 10) / 10,
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    occupancy: (i * 5) % 100,
    sport: sport as any,
    description: `Premium ${sport} facility.`,
    maxPlayers: maxPlayers,
    slotDuration: 45,
    pricePerPosition: 10 + (i % 5),
    isFullyBookedToday,
    positions: positions
  };
});

import tr from '@/locales/tr.json';
import en from '@/locales/en.json';
import de from '@/locales/de.json';
import ar from '@/locales/ar.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import ru from '@/locales/ru.json';
import zh from '@/locales/zh.json';

export interface Tournament {
  id: string;
  name: string;
  sport: SportBranch;
  location: string;
  lat: number;
  lng: number;
  reward: string;
  startDate: string;
  endDate: string;
  image: string;
  participants: number;
  maxParticipants: number;
  status: 'upcoming' | 'ongoing' | 'finished';
  organizer: string;
  ranking?: { teamId: string; rank: number; points: number; wins: number; losses: number; matchesPlayed: number }[];
}

export const DEMO_TOURNAMENTS: Tournament[] = [
  {
    id: 't1',
    name: 'İstanbul Cup 2026',
    sport: 'Football',
    location: 'Beşiktaş, İstanbul',
    lat: 41.0422,
    lng: 29.0083,
    reward: '50,000 VtCoin + Kupa',
    startDate: '2026-05-10',
    endDate: '2026-05-20',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    participants: 12,
    maxParticipants: 16,
    status: 'upcoming',
    organizer: 'VITA Sports Agency',
    ranking: [
      { teamId: 't1', rank: 1, points: 15, wins: 5, losses: 0, matchesPlayed: 5 },
      { teamId: 't2', rank: 2, points: 12, wins: 4, losses: 1, matchesPlayed: 5 },
      { teamId: 't3', rank: 3, points: 9, wins: 3, losses: 2, matchesPlayed: 5 },
    ]
  },
  {
    id: 't2',
    name: 'Ankara Basketbol Zirvesi',
    sport: 'Basketball',
    location: 'Çankaya, Ankara',
    lat: 39.9334,
    lng: 32.8597,
    reward: '25,000 VtCoin',
    startDate: '2026-06-15',
    endDate: '2026-06-25',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    participants: 8,
    maxParticipants: 8,
    status: 'ongoing',
    organizer: 'Ankara Gençlik Spor',
    ranking: [
      { teamId: 't4', rank: 1, points: 18, wins: 6, losses: 0, matchesPlayed: 6 },
      { teamId: 't5', rank: 2, points: 15, wins: 5, losses: 1, matchesPlayed: 6 },
    ]
  },
  {
    id: 't3',
    name: 'Ege Tenis Open',
    sport: 'Tennis',
    location: 'Bornova, İzmir',
    lat: 38.4622,
    lng: 27.2161,
    reward: '10,000 VtCoin + Sponsorluk',
    startDate: '2026-04-01',
    endDate: '2026-04-10',
    image: 'https://images.unsplash.com/photo-1595435063755-927644365c1a?auto=format&fit=crop&w=800&q=80',
    participants: 32,
    maxParticipants: 32,
    status: 'finished',
    organizer: 'Bornova Tenis Kulübü',
    ranking: [
      { teamId: 't6', rank: 1, points: 30, wins: 10, losses: 0, matchesPlayed: 10 },
    ]
  },
  {
    id: 't4',
    name: 'Kadıköy Plaj Voleybolu',
    sport: 'Beach Volleyball',
    location: 'Caddebostan, İstanbul',
    lat: 40.9634,
    lng: 29.0573,
    reward: '15,000 VtCoin',
    startDate: '2026-07-05',
    endDate: '2026-07-12',
    image: 'https://images.unsplash.com/photo-1623169389280-9284242687c4?auto=format&fit=crop&w=800&q=80',
    participants: 4,
    maxParticipants: 12,
    status: 'upcoming',
    organizer: 'Kadıköy Belediyesi'
  }
];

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
