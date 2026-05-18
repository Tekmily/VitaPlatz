// © Yusuf Tekmil - All Rights Reserved
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Post, Court, Tournament, Match, User, Club } from '@/types';
import { SPORTS_DATA as INITIAL_SPORTS_DATA } from '@/constants';
import { getVideo, getShortVideo, getImage, getTeamLogo, fetchImages } from '@/services/videoService';
import { DataRepository } from '@/services/api/repository';
import { useAuth } from './AuthContext';
import { useSocket } from './SocketContext';
import { useMatchStore } from '@/features/matches/store/useMatchStore';

// ... (keep interface as is)

// ... (keep interface DataContextType as is, but we might want to update it to use the repository functions)
// Actually, let's keep it and implement the methods using mediaRepository.

interface DataContextType {
  // ... (same as before)
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  clubs: Club[];
  setClubs: React.Dispatch<React.SetStateAction<Club[]>>;
  courts: Court[];
  setCourts: React.Dispatch<React.SetStateAction<Court[]>>;
  tournaments: Tournament[];
  setTournaments: React.Dispatch<React.SetStateAction<Tournament[]>>;
  matches: Match[];
  setMatches: React.Dispatch<React.SetStateAction<Match[]>>;
  sportsData: any[];
  setSportsData: React.Dispatch<React.SetStateAction<any[]>>;
  isAppLoading: boolean;
  refreshFeed: () => Promise<void>;
  
  // Optimized Maps
  userMap: Record<string, User>;
  courtMap: Record<string, Court>;
  clubMap: Record<string, Club>;
  
  // Media Services
  getVideo: (query: string) => Promise<string | null>;
  getShortVideo: (query: string) => Promise<string | null>;
  getImage: (query: string) => Promise<string | null>;
  getTeamLogo: (teamName: string) => Promise<string | null>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authTrigger, currentUser: authUser, isAuthenticated, isAppLoading: isAuthLoading } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const usersRef = React.useRef<User[]>([]);
  usersRef.current = users;

  const [clubs, setClubs] = useState<Club[]>([]);
  const [courts, setCourts] = useState<Court[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [sportsData, setSportsData] = useState<any[]>(INITIAL_SPORTS_DATA);
  const [isAppLoading, setIsAppLoading] = useState(true);
  
  const socket = useSocket(authUser?.id);
  const { updateMatch } = useMatchStore();

  useEffect(() => {
    if (!socket) return;

    socket.on('global_score_update', (data: { matchId: string; teamA_score: number; teamB_score: number; minute: number; status: string }) => {
      const updates = {
        teamA: { score: data.teamA_score },
        teamB: { score: data.teamB_score },
        minute: data.minute,
        status: data.status as any
      };

      // Update Local State
      setMatches(prev => prev.map(m => {
        if (m.id === data.matchId) {
          return {
            ...m,
            teamA: { ...m.teamA, score: data.teamA_score },
            teamB: { ...m.teamB, score: data.teamB_score },
            minute: data.minute,
            status: data.status as any
          };
        }
        return m;
      }));

      // Update Store
      updateMatch(data.matchId, updates as any);
    });

    socket.on('match_status_update', (data: { matchId: string; status: string }) => {
        const updates = { status: data.status as any };
        
        setMatches(prev => prev.map(m => {
          if (m.id === data.matchId) {
            return { ...m, ...updates };
          }
          return m;
        }));

        updateMatch(data.matchId, updates);
    });

    return () => {
      socket.off('global_score_update');
      socket.off('match_status_update');
    }
  }, [socket]);

  // Optimized lookup maps for O(1) performance
  const userMap = React.useMemo(() => {
    return users.reduce((acc, user) => {
      acc[user.id] = user;
      return acc;
    }, {} as Record<string, User>);
  }, [users]);

  const courtMap = React.useMemo(() => {
    return courts.reduce((acc, court) => {
      acc[court.id] = court;
      return acc;
    }, {} as Record<string, Court>);
  }, [courts]);

  const clubMap = React.useMemo(() => {
    return clubs.reduce((acc, club) => {
      acc[club.id] = club;
      return acc;
    }, {} as Record<string, Club>);
  }, [clubs]);

  const getVideoUrl = async (query: string) => {
    return await getVideo(query);
  };

  const getShortVideoUrl = async (query: string) => {
    return await getShortVideo(query);
  };

  const getImageUrl = async (query: string): Promise<string | null> => {
    return await getImage(query);
  };

  const getTeamLogoUrl = async (teamName: string): Promise<string | null> => {
    return await getTeamLogo(teamName);
  };

  const hydrateMedia = useCallback(async (data: any[], type: 'post' | 'court' | 'match' | 'tournament' | 'sport', targetUsers?: User[]) => {
    return Promise.all(data.map(async (item) => {
      let query = '';
      if (type === 'post') {
        const user = (targetUsers || usersRef.current).find(u => u.id === item.authorId);
        query = `${user?.branch || 'sports'} ${item.content.split(' ').slice(0, 2).join(' ')}`.trim();
        if (item.type === 'reel') {
          const video = await getShortVideo(query);
          return video ? { ...item, media: video } : item;
        } else if (item.type === 'post') {
          if (!item.media || item.media.includes('unsplash') || item.media.includes('picsum')) {
            const img = await getImage(query);
            return img ? { ...item, media: img } : item;
          }
        }
      } else {
        query = `${item.sport || item.name} ${type} stadium arena`.trim();
        const currentMedia = item.image || item.media;
        if (currentMedia?.includes('unsplash') || currentMedia?.includes('picsum')) {
          const img = await getImage(query);
          return img ? { ...item, [item.image ? 'image' : 'media']: img } : item;
        }
      }
      return item;
    }));
  }, []);

  const refreshFeed = useCallback(async () => {
    if (!authUser) return;
    
    setIsAppLoading(true);
    try {
      const rawPosts = await DataRepository.getFeed(authUser.id);
      const hydratedPosts = await hydrateMedia(rawPosts, 'post');
      setPosts(hydratedPosts);
    } catch (e) {
      console.error("Feed refresh error:", e);
    } finally {
      setIsAppLoading(false);
    }
  }, [hydrateMedia, authUser]);

  const hasInitializedRef = React.useRef(false);

  const initData = useCallback(async (userId: string = 'guest') => {
    // Avoid double-loading or loop
    if (hasInitializedRef.current && userId !== 'guest') {
      return;
    }
    
    setIsAppLoading(true);
    try {
      const isGuest = userId === 'guest';
      hasInitializedRef.current = !isGuest;
      
      const [rawUsers, rawClubs, rawCourts, rawMatches, rawTournaments, rawPosts] = await Promise.all([
        !isGuest ? DataRepository.getUsers().catch(() => []) : Promise.resolve([]),
        DataRepository.getClubs().catch(() => []),
        DataRepository.getCourts().catch(() => []),
        DataRepository.getMatches().catch(() => []),
        DataRepository.getTournaments().catch(() => []),
        !isGuest ? DataRepository.getFeed(userId).catch(() => []) : Promise.resolve([])
      ]);

      // Set base data immediately
      setUsers(rawUsers);
      setClubs(rawClubs);
      setTournaments(rawTournaments as Tournament[]);
      setCourts(rawCourts);

      // Background hydration for media items to stay responsive
      hydrateMedia(rawPosts, 'post', rawUsers).then(setPosts).catch(() => {});
      hydrateMedia(rawCourts, 'court', rawUsers).then(setCourts).catch(() => {});
      hydrateMedia(rawMatches, 'match', rawUsers).then(setMatches).catch(() => {});

    } catch (e) {
      console.error("Data initialization error:", e);
    } finally {
      setIsAppLoading(false);
    }
  }, [hydrateMedia]);

  useEffect(() => {
    if (!isAuthLoading) {
      const userId = (isAuthenticated && authUser && authUser.id !== '0') ? authUser.id : 'guest';
      initData(userId);
    }
  }, [initData, isAuthenticated, authUser?.id, isAuthLoading]);

  return (
    <DataContext.Provider value={{
      posts, setPosts,
      users, setUsers,
      clubs, setClubs,
      courts, setCourts,
      tournaments, setTournaments,
      matches, setMatches,
      sportsData, setSportsData,
      isAppLoading,
      refreshFeed,
      userMap, courtMap, clubMap,
      getVideo: getVideoUrl, getShortVideo: getShortVideoUrl, getImage: getImageUrl, getTeamLogo: getTeamLogoUrl
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
