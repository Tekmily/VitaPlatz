export interface SettingsState {
  theme: 'system' | 'light' | 'dark';
  darkMode: boolean;
  animations: boolean;
  subtitles: boolean;
  pushNotifications: boolean;
  dmNotifications: boolean;
  achievementNotifications: boolean;
  liveNotifications: boolean;
  privateAccount: boolean;
  onlineStatus: boolean;
  locationVisible: boolean;
  searchVisible: boolean;
  activityStatus: boolean;
  autoPlay: boolean;
  startMuted: boolean;
  dataSaver: boolean;
  hdVideo: boolean;
  vibration: boolean;
  highContrast: boolean;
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
