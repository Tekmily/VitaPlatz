import { SportBranch, SkillLevel, Rank, AppRole, PanelType, UserType, PresenceStatus, MembershipTier } from './enums';

export interface MateGroup {
  id: string;
  name: string;
  branch: SportBranch;
  userIds: string[];
}

export interface BaseUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  cover?: string;
  coverPosition?: { x: number; y: number };
  location: string;
  latitude?: number;
  longitude?: number;
  bio: string;
  userType?: UserType;
  isVerified?: boolean;
  followers: string[];
  following: string[];
  pendingFollowing?: string[];
  createdAt?: string;
  presence?: PresenceStatus;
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

export interface HealthData {
  steps: number;
  calories: number;
  activeMinutes: number;
  lastSync: string;
}

export interface TrustScore {
  score: number;
  badge: 'Düşük Güven' | 'Orta Seviye' | 'Güvenilir Kullanıcı' | 'Çok Güvenilir';
  reviewCount: number;
  averageRating: number;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'booking' | 'reward';
  amount: number;
  description: string;
  timestamp: string;
}

export type VisibilityScope = 'everyone' | 'non_followers' | 'contacts';

export interface UserPrivacySettings {
  profileVisibility: 'public' | 'private' | 'followers';
  visibilityScope?: VisibilityScope;
  showStats: boolean;
  showReviews: boolean;
  showFollowers: boolean;
  showAwards: boolean;
  showMedia: boolean;
  showHealth: boolean;
  showMatches: boolean;
}

export interface User extends BaseUser {
  email?: string;
  phoneNumber?: string;
  password?: string;
  paymentDataRef?: string;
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
  role?: 'user' | 'admin' | 'owner' | 'superadmin' | 'facility_manager' | 'event_manager' | 'sponsor';
  appRole?: AppRole;
  panelType?: PanelType;
  selectedBranches?: SportBranch[];
  privacySettings?: UserPrivacySettings;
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
  followedTournaments?: string[];
  followedCourts?: string[];
  followedFacilities?: string[];
  followedLeagues?: string[];
  clubMemberships?: { clubId: string; status: 'joined' | 'pending' }[];
  savedPosts?: string[];
  mateGroups?: MateGroup[];
  hasStory?: boolean;
  isLive?: boolean;
  viewerCount?: number;
  sportRole?: string;
  preferredSport?: SportBranch;
  accountRole?: string;
  extraDetails?: Record<string, string>;
  transactions?: Transaction[];
  reviews?: any[];
  trustScore?: number | TrustScore;
  membershipTier?: MembershipTier;
  paymentStatus?: 'FREE' | 'PAID' | 'PENDING' | 'FAILED';
}
