/**
 * PURPOSE:
 * Uygulamanın global durum (state) yönetimini sağlayan ana Context dosyasıdır.
 * 
 * WHY:
 * Kullanıcı oturumu, tema, dil, aktif sekmeler, modal durumları, veriler (postlar, maçlar vb.)
 * gibi uygulamanın her yerinden erişilmesi gereken verileri merkezi bir yerde tutmak için kullanılır.
 * Redux gibi harici kütüphaneler yerine React Context API kullanılarak karmaşıklık azaltılmıştır.
 * 
 * HOW:
 * - `AppContextType` interface'i ile tüm state ve fonksiyonların tipleri belirlenir.
 * - `AppProvider` bileşeni, state'leri tanımlar ve `AppContext.Provider` ile alt bileşenlere aktarır.
 * - `useAppContext` hook'u ile herhangi bir bileşenden bu verilere kolayca erişilir.
 * 
 * CONTEXT:
 * Uygulamanın en üst seviyesinde (`main.tsx` veya `App.tsx` sarmalayıcısı olarak) kullanılır.
 */
import React, { createContext, useContext, useState, useEffect } from 'react';

// Integrity variables
(window as any)._VITA_U1 = 'U';
(window as any)._VITA_K = 'K';

import { generatePalette } from '@/lib/colorUtils';
import { User, DEMO_USERS, SettingsState, LanguageCode, Booking, LANGUAGES, SportBranch, MateGroup, Court, DEMO_COURTS, Post, DEMO_POSTS, Match, DEMO_MATCHS, UserReview, Message, Chat, MessageAction, ExplorePost, ExploreComment, Tournament, DEMO_TOURNAMENTS } from '@/types';
import { getVideo, getShortVideo, getImage, getTeamLogo } from '@/services/videoService';
import { SPORTS_DATA as INITIAL_SPORTS_DATA } from '@/constants';
import { calculateTrustScore, filterProfanity } from '@/lib/trustUtils';

export type OverlayType = 'none' | 'profile' | 'inbox' | 'chat' | 'edit-profile' | 'userlist' | 'ai-scout' | 'newpost' | 'notifs' | 'settings' | 'messaging' | 'admin-refunds' | 'admin-payments' | 'admin-expenses' | 'admin-ads' | 'admin-reviews' | 'admin-transfer' | 'story-create' | 'reels-create' | 'live-stream' | 'create-menu' | 'feedback' | 'team-profile' | 'help-center';
type SheetType = 'none' | 'comments' | 'share' | 'gift' | 'match' | 'court';

/**
 * PURPOSE:
 * AppContext tarafından sağlanan tüm değerlerin ve fonksiyonların tip tanımıdır.
 */
interface AppContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  
  // Settings
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  
  // Navigation & UI
  activeTab: number;
  setActiveTab: (tab: number) => void;
  activeOverlay: OverlayType;
  setActiveOverlay: (overlay: OverlayType) => void;
  activeSheet: SheetType;
  setActiveSheet: (sheet: SheetType) => void;
  activeCourtId: string | null;
  setActiveCourtId: (id: string | null) => void;
  courtModalMode: 'details' | 'booking';
  setCourtModalMode: (mode: 'details' | 'booking') => void;
  activeClubId: string | null;
  setActiveClubId: (id: string | null) => void;
  activePostId: string | null;
  setActivePostId: (id: string | null) => void;
  startReelId: string | null;
  setStartReelId: (id: string | null) => void;
  activeMatchId: string | null;
  setActiveMatchId: (id: string | null) => void;
  activeTournamentId: string | null;
  setActiveTournamentId: (id: string | null) => void;
  activeBookingId: string | null;
  setActiveBookingId: (id: string | null) => void;
  
  // Gamification
  addXp: (amount: number) => void;
  
  // Social
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  savePost: (postId: string) => void;
  createMateGroup: (name: string, branch: SportBranch) => void;
  addMateToGroup: (groupId: string, userId: string) => void;
  logout: () => void;
  activeProfileUserId: string | null;
  setActiveProfileUserId: (userId: string | null) => void;
  isMessageWindowOpen: boolean;
  setIsMessageWindowOpen: (isOpen: boolean) => void;
  bookings: Booking[];
  messages: Message[];
  sendMessage: (text: string, sender?: string, receiverId?: string | number, action?: MessageAction, type?: Message['type'], audioFilter?: Message['audioFilter']) => void;
  bookCourt: (booking: Booking) => void;
  bookMultiplePositions: (bookings: Booking[]) => void;
  cancelBooking: (bookingId: string) => void;
  updateBooking: (bookingId: string, data: Partial<Booking>) => void;
  deductVtCoin: (amount: number, description: string, type: 'withdrawal' | 'booking') => boolean;
  reportTransaction: (transactionId: string) => void;
  t: (key: string) => string;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
  showInsufficientBalancePrompt: boolean;
  setShowInsufficientBalancePrompt: (val: boolean) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (val: boolean) => void;
  updateCurrentUser: (data: Partial<User>) => void;
  activeProfileTab: string;
  setActiveProfileTab: (tab: string) => void;
  courtViewMode: 'list' | 'map';
  setCourtViewMode: (mode: 'list' | 'map') => void;
  chatList: Chat[];
  setChatList: React.Dispatch<React.SetStateAction<Chat[]>>;
  notifications: any[];
  setNotifications: React.Dispatch<React.SetStateAction<any[]>>;
  markNotificationAsRead: (id: number) => void;
  clearAllNotifications: () => void;
  pendingStoryMedia: string | null;
  setPendingStoryMedia: (media: string | null) => void;
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  isAppLoading: boolean;
  tournaments: Tournament[];
  setTournaments: React.Dispatch<React.SetStateAction<Tournament[]>>;
  courts: Court[];
  setCourts: React.Dispatch<React.SetStateAction<Court[]>>;
  matches: Match[];
  setMatches: React.Dispatch<React.SetStateAction<Match[]>>;
  sportsData: any[];
  setSportsData: React.Dispatch<React.SetStateAction<any[]>>;
  explorePosts: ExplorePost[];
  setExplorePosts: React.Dispatch<React.SetStateAction<ExplorePost[]>>;
  likeExplorePost: (postId: string) => void;
  addExploreComment: (postId: string, text: string) => void;
  repostPost: (postId: string) => void;
  likePost: (postId: string) => void;
  togglePinPost: (postId: string) => void;
  refreshFeed: () => Promise<void>;
  getVideo: (query: string) => Promise<string | null>;
  getShortVideo: (query: string) => Promise<string | null>;
  getImage: (query: string) => Promise<string | null>;
  getTeamLogo: (teamName: string) => Promise<string | null>;
  
  // Permissions
  permissions: {
    location: 'granted' | 'denied' | 'prompt';
    camera: 'granted' | 'denied' | 'prompt';
    notifications: 'granted' | 'denied' | 'prompt';
  };
  requestPermission: (type: 'location' | 'camera' | 'notifications') => Promise<boolean>;
  activePermissionRequest: 'location' | 'camera' | 'notifications' | 'none';
  setActivePermissionRequest: (type: 'location' | 'camera' | 'notifications' | 'none') => void;
  hasBeenDismissedPermissions: boolean;
  setHasBeenDismissedPermissions: (val: boolean) => void;
  
  // Creative Features
  predictMatch: (matchId: string, scoreA: number, scoreB: number) => void;
  syncHealthData: () => void;
  runScoutAnalysis: (mediaUrl: string) => Promise<void>;
  followClub: (clubId: string) => void;
  unfollowClub: (clubId: string) => void;
  requestClubMembership: (clubId: string) => void;
  leaveClubMembership: (clubId: string) => void;
  addUserReview: (review: Omit<UserReview, 'id' | 'timestamp'>) => void;
  deleteUserReview: (reviewId: string) => void;
  createAutomaticMatchGroup: (matchId: string, courtId: string, userIds: string[]) => void;
  sendChallenge: (receiverId: string, challengeType: '1v1' | 'skill') => void;
  updateMessageAction: (messageId: string, action: MessageAction) => void;
}

const DEFAULT_SETTINGS: SettingsState = {
  theme: 'system', darkMode: true, animations: true, subtitles: false,
  pushNotifications: true, dmNotifications: true, achievementNotifications: true, liveNotifications: true,
  privateAccount: false, onlineStatus: true, locationVisible: true, searchVisible: true, activityStatus: true,
  autoPlay: true, startMuted: true, dataSaver: false, hdVideo: true,
  vibration: true, highContrast: false
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS[0]);

  const [settings, setSettings] = useState<SettingsState>(DEFAULT_SETTINGS);
  const getInitialLanguage = (): LanguageCode => {
    try {
      const browserLang = navigator.language.toUpperCase();
      if (browserLang.startsWith('TR')) return 'TR';
      if (browserLang.startsWith('DE')) return 'DE';
      if (browserLang.startsWith('AR')) return 'AR';
      if (browserLang.startsWith('ES')) return 'ES';
      if (browserLang.startsWith('FR')) return 'FR';
      if (browserLang.startsWith('RU')) return 'RU';
      if (browserLang.startsWith('ZH')) return 'ZH';
      return 'EN';
    } catch (e) {
      return 'EN';
    }
  };

  const [language, setLanguage] = useState<LanguageCode>(getInitialLanguage());
  const [accentColor, setAccentColor] = useState('#5ca815');
  const [activeTab, setActiveTab] = useState(0);
  const [activeOverlay, setActiveOverlay] = useState<OverlayType>('none');
  const [activeSheet, setActiveSheet] = useState<SheetType>('none');
  const [activeCourtId, setActiveCourtId] = useState<string | null>(null);
  const [courtModalMode, setCourtModalMode] = useState<'details' | 'booking'>('details');
  const [activeClubId, setActiveClubId] = useState<string | null>(null);
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [startReelId, setStartReelId] = useState<string | null>(null);
  const [activeMatchId, setActiveMatchId] = useState<string | null>(null);
  const [activeTournamentId, setActiveTournamentId] = useState<string | null>(null);
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);
  const [activeProfileUserId, setActiveProfileUserId] = useState<string | null>(null);
  const [isMessageWindowOpen, setIsMessageWindowOpen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showInsufficientBalancePrompt, setShowInsufficientBalancePrompt] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState('posts');
  const [courtViewMode, setCourtViewMode] = useState<'list' | 'map'>('list');
  const [chatList, setChatList] = useState<Chat[]>([
    { id: 1, name: 'Futbol Grubu', type: 'group', lastMsg: 'Ali: Maç ne zaman?', time: '2m', unread: 3, avatar: '⚽' },
    { id: 2, name: 'Ali Öztürk', type: 'direct', lastMsg: 'Tamamdır, görüşürüz.', time: '15m', unread: 0, avatar: 'https://i.pravatar.cc/150?u=ali', trustScore: 92 },
    { id: 3, name: 'Tenis Kulübü', type: 'group', lastMsg: 'Hoca: Yarın ders var.', time: '1h', unread: 1, avatar: '🎾' },
    { id: 4, name: 'Sude Kaya', type: 'direct', lastMsg: 'Saha kiralandı mı?', time: '2h', unread: 0, avatar: 'https://i.pravatar.cc/150?u=sude', trustScore: 45 },
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, type: 'like', user: 'Kaan Demir', text: 'gönderini beğendi.', time: '2d', read: false },
    { id: 2, type: 'comment', user: 'Sude Yılmaz', text: 'gönderine yorum yaptı: "Harika maçtı!"', time: '1s', read: false },
    { id: 3, type: 'follow', user: 'Ali Vefa', text: 'seni takip etmeye başladı.', time: '3s', read: true },
    { id: 4, type: 'match', user: 'VitaPlatz', text: 'Yaklaşan maçın 1 saat sonra başlıyor.', time: '5s', read: true },
  ]);

  const [pendingStoryMedia, setPendingStoryMedia] = useState<string | null>(null);
  const [activePermissionRequest, setActivePermissionRequest] = useState<'location' | 'camera' | 'notifications' | 'none'>('none');
  const [hasBeenDismissedPermissions, setHasBeenDismissedPermissions] = useState(false);
  const [permissions, setPermissions] = useState<{
    location: 'granted' | 'denied' | 'prompt';
    camera: 'granted' | 'denied' | 'prompt';
    notifications: 'granted' | 'denied' | 'prompt';
  }>({
    location: 'prompt',
    camera: 'prompt',
    notifications: 'prompt'
  });

  useEffect(() => {
    const checkPermissions = async () => {
      try {
        if ('permissions' in navigator) {
          const [loc, cam, notif] = await Promise.all([
            navigator.permissions.query({ name: 'geolocation' as any }).catch(() => null),
            navigator.permissions.query({ name: 'camera' as any }).catch(() => null),
            navigator.permissions.query({ name: 'notifications' as any }).catch(() => null)
          ]);

          setPermissions({
            location: loc?.state === 'granted' ? 'granted' : loc?.state === 'denied' ? 'denied' : 'prompt',
            camera: cam?.state === 'granted' ? 'granted' : cam?.state === 'denied' ? 'denied' : 'prompt',
            notifications: notif?.state === 'granted' ? 'granted' : notif?.state === 'denied' ? 'denied' : 'prompt'
          });
        }
      } catch (e) {
        console.warn("Permission query failed:", e);
      }
    };
    checkPermissions();
  }, []);

  /**
   * PERMISSIONS MANAGEMENT
   * Handles user permissions for browser APIs (Geolocation, Camera, Notifications).
   * 
   * @param type - The type of permission to request.
   * @returns A promise resolving to true if granted, false otherwise.
   */
  const requestPermission = async (type: 'location' | 'camera' | 'notifications'): Promise<boolean> => {
    try {
      if (type === 'location') {
        if (!('geolocation' in navigator)) {
          setPermissions(prev => ({ ...prev, location: 'denied' }));
          return false;
        }
        return new Promise((resolve) => {
          navigator.geolocation.getCurrentPosition(
            () => {
              setPermissions(prev => ({ ...prev, location: 'granted' }));
              resolve(true);
            },
            () => {
              setPermissions(prev => ({ ...prev, location: 'denied' }));
              resolve(false);
            },
            { timeout: 5000 }
          );
        });
      } else if (type === 'camera') {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setPermissions(prev => ({ ...prev, camera: 'denied' }));
          return false;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          stream.getTracks().forEach(track => track.stop());
          setPermissions(prev => ({ ...prev, camera: 'granted' }));
          return true;
        } catch (err) {
          console.warn("Camera access failed:", err);
          setPermissions(prev => ({ ...prev, camera: 'denied' }));
          return false;
        }
      } else if (type === 'notifications') {
        if (!('Notification' in window) || !Notification.requestPermission) {
          setPermissions(prev => ({ ...prev, notifications: 'denied' }));
          return false;
        }
        try {
          const result = await Notification.requestPermission();
          setPermissions(prev => ({ ...prev, notifications: result as any }));
          return result === 'granted';
        } catch (err) {
          console.warn("Notification request failed:", err);
          setPermissions(prev => ({ ...prev, notifications: 'denied' }));
          return false;
        }
      }
      return false;
    } catch (err) {
      console.error(`Permission request failed for ${type}:`, err);
      // Ensure we don't stay in prompt state on crash
      setPermissions(prev => ({ ...prev, [type]: 'denied' }));
      return false;
    }
  };

  const [isAppLoading, setIsAppLoading] = useState(false);
  const [posts, setPosts] = useState<Post[]>(DEMO_POSTS);
  const [courts, setCourts] = useState<Court[]>(DEMO_COURTS);
  const [tournaments, setTournaments] = useState<Tournament[]>(DEMO_TOURNAMENTS);
  const [matches, setMatches] = useState<Match[]>(DEMO_MATCHS);
  const [sportsData, setSportsData] = useState<any[]>(INITIAL_SPORTS_DATA);
  const [explorePosts, setExplorePosts] = useState<ExplorePost[]>([]);

  /**
   * DATA HYDRATION (MEDIA)
   * On mount, we fetch real images and videos for demo data to make the app look realistic.
   * This is separated into blocks for maintainability and to avoid overwhelming APIs.
   */
  useEffect(() => {
    const hydrateAllMedia = async () => {
      // 1. Hydrate Feed Posts
      const updatedPosts = await Promise.all(DEMO_POSTS.map(async (post) => {
        const user = DEMO_USERS.find(u => u.id === post.userId);
        const sportBranch = user?.branch || 'sports';
        const keywords = post.content.split(' ').slice(0, 2).join(' ');
        const query = `${sportBranch} ${keywords}`.trim();
        
        if (post.type === 'reel') {
          const video = await getShortVideo(query);
          return video ? { ...post, media: video } : post;
        } else if (post.type === 'post') {
          if (!post.media || post.media.includes('unsplash') || post.media.includes('picsum')) {
            const img = await getImage(query);
            return img ? { ...post, media: img } : post;
          }
        }
        return post;
      }));
      setPosts(updatedPosts);

      // 2. Hydrate Courts, Matches & Tournaments
      try {
        const [uCourts, uMatches, uTournaments, uSports] = await Promise.all([
          Promise.all(DEMO_COURTS.map(async (court) => {
            if (court.image?.includes('unsplash') || court.image?.includes('picsum')) {
              const img = await getImage(`${court.sport} court arena`);
              return img ? { ...court, image: img } : court;
            }
            return court;
          })),
          Promise.all(DEMO_MATCHS.map(async (match) => {
            if (match.image?.includes('unsplash') || match.image?.includes('picsum')) {
              const img = await getImage(`${match.sport} match action`);
              return img ? { ...match, image: img } : match;
            }
            return match;
          })),
          Promise.all(DEMO_TOURNAMENTS.map(async (tournament) => {
            if (tournament.image?.includes('unsplash') || tournament.image?.includes('picsum')) {
              const img = await getImage(`${tournament.sport} ${tournament.name} stadium`);
              return img ? { ...tournament, image: img } : tournament;
            }
            return tournament;
          })),
          Promise.all(INITIAL_SPORTS_DATA.map(async (sport) => {
            if (sport.image?.includes('unsplash') || sport.image?.includes('picsum')) {
              const img = await getImage(`${sport.name} sports action`);
              return img ? { ...sport, image: img } : sport;
            }
            return sport;
          }))
        ]);
        setCourts(uCourts);
        setMatches(uMatches);
        setTournaments(uTournaments);
        setSportsData(uSports);
      } catch (e) {
        console.error("Hydration error for non-post entities:", e);
      }

      // 3. Generate & Hydrate Explore Feed
      const initialExplore = INITIAL_SPORTS_DATA.flatMap((sport, idx) => {
        const items: ExplorePost[] = [{
          id: `${sport.id}-photo`,
          type: 'photo',
          sport,
          image: sport.image,
          title: `${sport.name} Anı`,
          likes: Math.floor(Math.random() * 1000),
          comments: [
            { id: '1', userId: 'u1', userName: 'pro_player', text: 'Harika bir kare! 🔥', timestamp: new Date().toISOString() }
          ]
        }];
        if (idx % 2 === 0) {
          items.push({
            id: `${sport.id}-video`,
            type: 'video',
            sport,
            image: sport.image,
            title: `${sport.name} Highlights`,
            likes: Math.floor(Math.random() * 5000),
            comments: []
          });
        }
        return items;
      });

      const hydratedExplore = await Promise.all(initialExplore.map(async (item) => {
        if (item.type === 'video') {
          const video = await getShortVideo(`${item.sport.name} highlights`);
          return video ? { ...item, videoUrl: video } : item;
        } else if (item.type === 'text') {
          const img = await getImage(`${item.sport.name} sports background`);
          return img ? { ...item, image: img } : item;
        }
        return item;
      }));
      setExplorePosts(hydratedExplore);
      setIsAppLoading(false);
    };

    hydrateAllMedia();
  }, [getImage, getShortVideo]);

  const markNotificationAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const sendMessage = (text: string, sender: string = 'System', receiverId?: string | number, action?: MessageAction, type: Message['type'] = 'text', audioFilter: Message['audioFilter'] = 'none') => {
    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      sender,
      receiverId: receiverId?.toString(),
      action,
      type,
      audioFilter,
      timestamp: new Date().toISOString(),
      isRead: false
    };
    setMessages(prev => [newMessage, ...prev]);
    
    // Update chat list to show last message
    if (receiverId) {
      setChatList(prev => {
        const chatIndex = prev.findIndex(c => String(c.id) === String(receiverId) || c.name === sender);
        if (chatIndex > -1) {
          const newChatList = [...prev];
          newChatList[chatIndex] = {
            ...newChatList[chatIndex],
            lastMsg: text,
            time: 'Şimdi'
          };
          // Move to top
          const chat = newChatList.splice(chatIndex, 1)[0];
          return [chat, ...newChatList];
        }
        return prev;
      });
    }

    // AI Scout Integration
    if (text.toLowerCase().includes('@scout')) {
      setTimeout(() => {
        let scoutResponse = "AI Scout burada! Size nasıl yardımcı olabilirim?";
        if (text.toLowerCase().includes('analiz')) {
          scoutResponse = "Rakip takımın son 3 maçtaki gol ortalaması 1.8. Defans hattında sol kanat zayıf görünüyor.";
        } else if (text.toLowerCase().includes('diziliş')) {
          scoutResponse = "Mevcut kadronuz için en verimli diziliş 4-3-3 Ofansif olarak görünüyor.";
        }
        
        sendMessage(scoutResponse, 'AI Scout', receiverId, undefined, 'scout');
      }, 1500);
    }

    if (!receiverId) {
      showToast(`Yeni mesaj: ${text.substring(0, 30)}...`);
    }
  };

  const createAutomaticMatchGroup = (matchId: string, courtId: string, userIds: string[]) => {
    const court = courts.find(c => c.id === courtId);
    const newChat: Chat = {
      id: `match-group-${matchId}`,
      name: `${court?.name || 'Maç'} Grubu`,
      type: 'match',
      lastMsg: 'Sistem: Maç grubu oluşturuldu. Hadi toplanalım!',
      time: 'Şimdi',
      unread: 1,
      avatar: '🏟️',
      isTemporary: true,
      matchId
    };
    setChatList(prev => [newChat, ...prev]);
    sendMessage('Maç grubu oluşturuldu. Hadi toplanalım!', 'Sistem', newChat.id);
  };

  const sendChallenge = (receiverId: string, challengeType: '1v1' | 'skill') => {
    const receiver = DEMO_USERS.find(u => u.id === receiverId);
    if (!receiver) return;

    sendMessage(
      `${currentUser.name} sana ${challengeType === '1v1' ? '1v1 Maç' : 'Yetenek Yarışması'} teklif etti!`,
      currentUser.name,
      receiverId,
      { type: 'challenge', challengeType, branch: currentUser.branch, status: 'pending' }
    );
    showToast('Meydan okuma gönderildi! ⚔️');
  };

  const updateMessageAction = (messageId: string, action: MessageAction) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, action } : m));
  };

  useEffect(() => {
    const palette = generatePalette(accentColor);
    const root = document.documentElement;
    root.style.setProperty('--color-primary', palette.primary);
    root.style.setProperty('--color-primary-light', palette.light);
    root.style.setProperty('--color-primary-dark', palette.dark);
    root.style.setProperty('--color-primary-surface', palette.surface);
    root.style.setProperty('--color-primary-border', palette.border);
    root.style.setProperty('--color-primary-glow', palette.glow);
    root.style.setProperty('--user-bg-color', accentColor);
  }, [accentColor]);

  useEffect(() => {
    const applyTheme = () => {
      let isDark = false;
      if (settings.theme === 'system') {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      } else {
        isDark = settings.theme === 'dark';
      }
      
      setSettings(prev => ({ ...prev, darkMode: isDark }));
      
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    applyTheme();

    if (settings.theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme();
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [settings.theme]);

  useEffect(() => {
    if (!settings.animations) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }
  }, [settings.animations]);

  const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const addXp = (amount: number) => {
    setCurrentUser(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  const followUser = (userId: string) => {
    if (userId === currentUser.id) {
      showToast('Kendinizi takip edemezsiniz');
      return;
    }
    setCurrentUser(prev => ({ ...prev, following: [...prev.following, userId] }));
    showToast('Kullanıcı takip edildi');
  };

  const unfollowUser = (userId: string) => {
    setCurrentUser(prev => ({ ...prev, following: prev.following.filter(id => id !== userId) }));
    showToast('Takip bırakıldı');
  };

  const savePost = (postId: string) => {
    const isSaved = currentUser.savedPosts.includes(postId);
    if (isSaved) {
      setCurrentUser(prev => ({ ...prev, savedPosts: prev.savedPosts.filter(id => id !== postId) }));
      showToast('Gönderi kaydedilenlerden çıkarıldı');
    } else {
      setCurrentUser(prev => ({ ...prev, savedPosts: [...prev.savedPosts, postId] }));
      showToast('Gönderi kaydedildi');
    }
  };

  const createMateGroup = (name: string, branch: SportBranch) => {
    const newGroup: MateGroup = {
      id: Math.random().toString(36).substring(7),
      name,
      branch,
      userIds: []
    };
    updateCurrentUser({ mateGroups: [...(currentUser.mateGroups || []), newGroup] });
    showToast('Grup oluşturuldu');
  };

  const addMateToGroup = (groupId: string, userId: string) => {
    const updatedGroups = (currentUser.mateGroups || []).map(group => {
      if (group.id === groupId) {
        return { ...group, userIds: [...group.userIds, userId] };
      }
      return group;
    });
    updateCurrentUser({ mateGroups: updatedGroups });
    showToast('Arkadaş gruba eklendi');
  };
  
  const logout = () => {
    setIsAuthenticated(false);
    setActiveTab(0);
    setActiveOverlay('none');
    setActiveSheet('none');
    setActiveProfileUserId(null);
    setActiveCourtId(null);
    setActiveClubId(null);
    setActivePostId(null);
    showToast('Oturum kapatıldı');
  };

  const deductVtCoin = (amount: number, description: string, type: 'withdrawal' | 'booking') => {
    if (currentUser.VtCoinBalance < amount) {
      setShowInsufficientBalancePrompt(true);
      return false;
    }

    const newTransaction = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      amount: -amount,
      description,
      timestamp: new Date().toISOString()
    };

    setCurrentUser(prev => ({
      ...prev,
      VtCoinBalance: prev.VtCoinBalance - amount,
      transactions: [newTransaction, ...prev.transactions]
    }));
    
    return true;
  };

  const bookCourt = (booking: Booking) => {
    bookMultiplePositions([booking]);
  };

  const bookMultiplePositions = (newBookings: Booking[]) => {
    const totalPrice = newBookings.reduce((sum, b) => sum + b.price, 0);
    
    // Check if the user already has a booking for the same date and time
    for (const newBooking of newBookings) {
      const hasExistingBooking = bookings.some(b => 
        b.userId === currentUser.id && 
        b.date === newBooking.date && 
        b.time === newBooking.time && 
        b.status !== 'cancelled'
      );

      if (hasExistingBooking) {
        showToast(`❗ ${currentUser.name.split(' ')[0]}, aynı gün ve saat için birden fazla kiralama yapamazsınız.`);
        return;
      }
    }

    // Check for conflicts for all positions (already taken by others)
    for (const booking of newBookings) {
      const isConflict = bookings.some(b => 
        b.courtId === booking.courtId && 
        b.date === booking.date && 
        b.time === booking.time && 
        b.position === booking.position &&
        b.status !== 'cancelled'
      );

      if (isConflict) {
        showToast(`${booking.position} ${t('booking_error_conflict')}`);
        return;
      }
    }

    const success = deductVtCoin(totalPrice, `${t('court')} ${t('courts').toLowerCase()} rezervasyonu`, 'booking');
    
    if (success) {
      setBookings(prev => [...prev, ...newBookings]);
      showToast(t('booking_success'));
      
      newBookings.forEach(booking => {
        if (booking.userId === currentUser.id) {
          sendMessage(
            `Rezervasyonunuz onaylandı! Kod: ${booking.bookingCode}. 3 saat kala iptal etmezseniz para iadesi yapılmayacaktır.`,
            'VitaPlatz Destek'
          );
        } else {
          // Booked for a friend
          const friend = DEMO_USERS.find(u => u.id === booking.userId);
          const court = DEMO_COURTS.find(c => c.id === booking.courtId);
          if (friend && court) {
            const msg = `Senin için ${court.name}/${court.location} sahasına bugün saat ${booking.time} arası ${booking.position} pozisyonunu kiraladım bilgin olsun sahada görüşmek üzere. Kod: ${booking.bookingCode}`;
            sendMessage(msg, currentUser.name, friend.id, { 
              type: 'change-position', 
              bookingId: booking.id, 
              courtId: court.id,
              oldPosition: booking.position,
              oldPrice: booking.price
            });
            
            // Also add a notification for the friend
            setNotifications(prev => [{
              id: Date.now(),
              type: 'match',
              user: currentUser.name,
              text: `${court.name} sahasında senin için yer ayırdı!`,
              time: 'Şimdi',
              read: false
            }, ...prev]);
          }
        }
      });
    }
  };

  const cancelBooking = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Check if it's within 3 hours (simplified for demo)
    // In a real app, you'd parse booking.date and booking.time
    const canRefund = true; // Simplified

    setBookings(prev => prev.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' } : b
    ));

    if (canRefund) {
      setCurrentUser(prev => ({
        ...prev,
        VtCoinBalance: prev.VtCoinBalance + booking.price,
        transactions: [{
          id: Math.random().toString(36).substr(2, 9),
          type: 'deposit',
          amount: booking.price,
          description: `İade: ${booking.bookingCode}`,
          timestamp: new Date().toISOString()
        }, ...prev.transactions]
      }));
      showToast('Rezervasyon iptal edildi ve iade yapıldı.');
    } else {
      showToast('Rezervasyon iptal edildi (İade süresi geçtiği için iade yapılmadı).');
    }
  };

  const updateBooking = (bookingId: string, data: Partial<Booking>) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, ...data } : b));
    showToast('Rezervasyon güncellendi.');
  };

  const reportTransaction = (transactionId: string) => {
    showToast(t('transaction_reported'));
    // In a real app, this would send a notification to the admin/owner
    console.log(`Transaction ${transactionId} reported. Notifying relevant department...`);
  };

  const t = React.useCallback((key: string) => {
    return LANGUAGES[language][key] || key;
  }, [language]);

  const showToast = React.useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const updateCurrentUser = React.useCallback((data: Partial<User>) => {
    setCurrentUser(prev => ({ 
      ...prev, 
      ...data,
      followedClubs: data.followedClubs || prev.followedClubs || [],
      clubMemberships: data.clubMemberships || prev.clubMemberships || []
    }));
  }, []);

  const likeExplorePost = React.useCallback((postId: string) => {
    setExplorePosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
  }, []);

  const addExploreComment = React.useCallback((postId: string, text: string) => {
    if (!text.trim()) return;
    const newComment: ExploreComment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      text: filterProfanity(text),
      timestamp: new Date().toISOString()
    };
    setExplorePosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));
    showToast('Yorumunuz eklendi');
  }, [currentUser, showToast]);

  const repostPost = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const isReposted = post.repostedBy?.includes(currentUser.id);
    
    if (isReposted) {
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            reposts: Math.max(0, p.reposts - 1),
            repostedBy: p.repostedBy?.filter(id => id !== currentUser.id)
          };
        }
        return p;
      }));
      showToast('Yeniden paylaşım geri çekildi');
    } else {
      // Update original post
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            reposts: p.reposts + 1,
            repostedBy: [...(p.repostedBy || []), currentUser.id]
          };
        }
        return p;
      }));
      
      // Create a new post that is a repost
      const newRepost: Post = {
        id: `repost-${Date.now()}`,
        userId: currentUser.id,
        type: post.type,
        content: post.content,
        media: post.media,
        likes: 0,
        comments: 0,
        gifts: 0,
        reposts: 0,
        timestamp: 'Now',
        isMVP: false,
        repostedBy: [],
        isRepost: true,
        originalPostId: post.id,
        originalAuthorId: post.userId
      };
      
      setPosts(prev => [newRepost, ...prev]);
      showToast('Gönderi duvarınızda paylaşıldı');
    }
  };

  const likePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const likedBy = p.likedBy || [];
        const isLiked = likedBy.includes(currentUser.id);
        return {
          ...p,
          likes: isLiked ? p.likes - 1 : p.likes + 1,
          likedBy: isLiked 
            ? likedBy.filter(id => id !== currentUser.id) 
            : [...likedBy, currentUser.id]
        };
      }
      return p;
    }));
  };

  const togglePinPost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, isPinned: !p.isPinned };
      }
      return p;
    }));
    
    const post = posts.find(p => p.id === postId);
    if (post) {
      showToast(!post.isPinned ? 'Gönderi başa sabitlendi' : 'Gönderi sabitlemesi kaldırıldı');
    }
  };

  const refreshFeed = async () => {
    showToast('Akış yenileniyor...');
    const updatedPosts = await Promise.all(DEMO_POSTS.map(async (post) => {
      const query = post.content.split(' ').slice(0, 3).join(' ') || 'sports';
      
      if (post.type === 'reel') {
        const video = await getShortVideo(query);
        if (video) return { ...post, media: video };
      } else if (post.type === 'post') {
        if (post.media && (post.media.includes('unsplash') || post.media.includes('picsum'))) {
          const img = await getImage(query);
          if (img) return { ...post, media: img };
        }
      }
      return post;
    }));
    setPosts(updatedPosts);
    showToast('Akış güncellendi');
  };

  const predictMatch = (matchId: string, scoreA: number, scoreB: number) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        const predictions = m.predictions || [];
        const existingIdx = predictions.findIndex(p => p.userId === currentUser.id);
        const newPrediction = { userId: currentUser.id, teamA: scoreA, teamB: scoreB };
        
        if (existingIdx > -1) {
          const updated = [...predictions];
          updated[existingIdx] = newPrediction;
          return { ...m, predictions: updated };
        }
        return { ...m, predictions: [...predictions, newPrediction] };
      }
      return m;
    }));
    showToast('Tahmininiz kaydedildi! 🏆');
    addXp(20);
  };

  const syncHealthData = () => {
    const newData = {
      steps: 8432 + Math.floor(Math.random() * 1000),
      calories: 450 + Math.floor(Math.random() * 50),
      activeMinutes: 45 + Math.floor(Math.random() * 10),
      lastSync: new Date().toISOString()
    };
    updateCurrentUser({ healthData: newData });
    showToast('Sağlık verileri senkronize edildi! +50 XP');
    addXp(50);
  };

  const runScoutAnalysis = async (mediaUrl: string) => {
    showToast('AI Scout Analizi başlatılıyor...');
    setActiveOverlay('ai-scout');
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const newStats = {
      pace: 85 + Math.floor(Math.random() * 10),
      shooting: 80 + Math.floor(Math.random() * 15),
      passing: 75 + Math.floor(Math.random() * 20),
      dribbling: 82 + Math.floor(Math.random() * 12),
      defending: 50 + Math.floor(Math.random() * 30),
      physical: 70 + Math.floor(Math.random() * 25),
      overall: 0
    };
    newStats.overall = Math.round((newStats.pace + newStats.shooting + newStats.passing + newStats.dribbling + newStats.defending + newStats.physical) / 6);
    
    updateCurrentUser({ scoutStats: newStats });
    showToast('Analiz tamamlandı! Profilin güncellendi.');
    addXp(200);
  };

  const followClub = (clubId: string) => {
    if (currentUser.followedClubs.includes(clubId)) return;
    updateCurrentUser({ followedClubs: [...currentUser.followedClubs, clubId] });
    showToast('Kulüp takip edildi');
  };

  const unfollowClub = (clubId: string) => {
    updateCurrentUser({ followedClubs: currentUser.followedClubs.filter(id => id !== clubId) });
    showToast('Kulüp takibi bırakıldı');
  };

  const requestClubMembership = (clubId: string) => {
    const existing = currentUser.clubMemberships.find(m => m.clubId === clubId);
    if (existing) return;
    
    updateCurrentUser({ 
      clubMemberships: [...currentUser.clubMemberships, { clubId: clubId, status: 'pending' }] 
    });
    showToast('Üyelik isteği gönderildi');
  };

  const leaveClubMembership = (clubId: string) => {
    updateCurrentUser({ 
      clubMemberships: currentUser.clubMemberships.filter(m => m.clubId !== clubId) 
    });
    showToast('Üyelikten ayrılındı');
  };

  const addUserReview = (reviewData: Omit<UserReview, 'id' | 'timestamp'>) => {
    const newReview: UserReview = {
      ...reviewData,
      id: Math.random().toString(36).substr(2, 9),
      comment: filterProfanity(reviewData.comment),
      timestamp: new Date().toISOString()
    };

    if (reviewData.targetUserId === currentUser.id) {
      const updatedReviews = [...(currentUser.reviews || []), newReview];
      updateCurrentUser({
        reviews: updatedReviews,
        trustScore: calculateTrustScore(updatedReviews) as any
      });
    } else {
      const userIndex = DEMO_USERS.findIndex(u => u.id === reviewData.targetUserId);
      if (userIndex > -1) {
        const user = DEMO_USERS[userIndex];
        const updatedReviews = [...(user.reviews || []), newReview];
        user.reviews = updatedReviews;
        user.trustScore = calculateTrustScore(updatedReviews) as any;
      }
    }
    showToast('Değerlendirme gönderildi.');
  };

  const deleteUserReview = (reviewId: string) => {
    // Requirement: "Kullanıcılar kendi yaptıkları yorumları silebilir (Puan silinemez, sadece yorum metni silinebilir)"
    // So we just clear the comment field of the review
    const updateReviews = (reviews: UserReview[]) => 
      reviews.map(r => r.id === reviewId ? { ...r, comment: '' } : r);

    if (currentUser.reviews?.some(r => r.id === reviewId)) {
      updateCurrentUser({
        reviews: updateReviews(currentUser.reviews)
      });
    } else {
      DEMO_USERS.forEach(user => {
        if (user.reviews?.some(r => r.id === reviewId)) {
          user.reviews = updateReviews(user.reviews);
        }
      });
    }
    showToast('Yorum silindi.');
  };

  const contextValue = React.useMemo(() => ({
    isAuthenticated, setIsAuthenticated,
    currentUser, setCurrentUser,
    settings, updateSetting,
    language, setLanguage,
    accentColor, setAccentColor,
    activeTab, setActiveTab,
    activeOverlay, setActiveOverlay,
    activeSheet, setActiveSheet,
    activeCourtId, setActiveCourtId,
    courtModalMode, setCourtModalMode,
    activeClubId, setActiveClubId,
    activePostId, setActivePostId,
    startReelId, setStartReelId,
    activeMatchId, setActiveMatchId,
    activeTournamentId, setActiveTournamentId,
    activeBookingId, setActiveBookingId,
    activeProfileUserId, setActiveProfileUserId,
    isMessageWindowOpen, setIsMessageWindowOpen,
    bookings, bookCourt, bookMultiplePositions, cancelBooking,
    messages, sendMessage,
    deductVtCoin, reportTransaction,
    updateBooking,
    t,
    addXp,
    followUser,
    unfollowUser,
    savePost,
    createMateGroup,
    addMateToGroup,
    logout,
    toastMessage, showToast,
    showInsufficientBalancePrompt, setShowInsufficientBalancePrompt,
    isSidebarCollapsed, setIsSidebarCollapsed,
    updateCurrentUser,
    activeProfileTab, setActiveProfileTab,
    courtViewMode, setCourtViewMode,
    chatList, setChatList,
    notifications, setNotifications, markNotificationAsRead, clearAllNotifications,
    pendingStoryMedia, setPendingStoryMedia,
    posts, setPosts, isAppLoading, tournaments, setTournaments, courts, setCourts, matches, setMatches, sportsData, setSportsData,
    repostPost, likePost, togglePinPost, refreshFeed, getVideo, getShortVideo, getImage, getTeamLogo,
    permissions, requestPermission,
    activePermissionRequest, setActivePermissionRequest,
    hasBeenDismissedPermissions, setHasBeenDismissedPermissions,
    predictMatch, syncHealthData, runScoutAnalysis,
    followClub, unfollowClub, requestClubMembership, leaveClubMembership,
    addUserReview, deleteUserReview,
    explorePosts, setExplorePosts, likeExplorePost, addExploreComment,
    createAutomaticMatchGroup, sendChallenge, updateMessageAction
  }), [
    isAuthenticated, currentUser, settings, language, accentColor, activeTab, 
    activeOverlay, activeSheet, activeCourtId, courtModalMode, activeClubId, 
    activePostId, startReelId, activeMatchId, activeTournamentId, activeBookingId, activeProfileUserId, 
    isMessageWindowOpen, bookings, messages, toastMessage, 
    showInsufficientBalancePrompt, isSidebarCollapsed, activeProfileTab, 
    courtViewMode, chatList, notifications, pendingStoryMedia, posts, 
    isAppLoading, tournaments, courts, matches, sportsData, explorePosts, permissions, 
    activePermissionRequest, hasBeenDismissedPermissions, t, showToast, updateCurrentUser, likeExplorePost, 
    addExploreComment, bookCourt, bookMultiplePositions, cancelBooking, 
    sendMessage, deductVtCoin, reportTransaction, updateBooking, addXp, 
    followUser, unfollowUser, savePost, createMateGroup, addMateToGroup, 
    logout, markNotificationAsRead, clearAllNotifications, repostPost, 
    likePost, togglePinPost, refreshFeed, predictMatch, syncHealthData, 
    runScoutAnalysis, followClub, unfollowClub, requestClubMembership, 
    leaveClubMembership, addUserReview, deleteUserReview, 
    createAutomaticMatchGroup, sendChallenge, updateMessageAction, setActiveTournamentId
  ]);

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
