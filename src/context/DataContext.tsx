// © Yusuf Tekmil - All Rights Reserved
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Post, Court, Tournament, Match, User, Club } from '@/types';
import { SPORTS_DATA as INITIAL_SPORTS_DATA } from '@/constants';
import { mediaRepository } from '@/repositories/mediaRepository';
import { DataRepository } from '@/services/api/repository';
import { useAuth } from './AuthContext';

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
  const { authTrigger, currentUser: authUser } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const usersRef = React.useRef<User[]>([]);
  
  useEffect(() => {
    usersRef.current = users;
  }, [users]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [courts, setCourts] = useState<Court[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [sportsData, setSportsData] = useState<any[]>(INITIAL_SPORTS_DATA);
  const [isAppLoading, setIsAppLoading] = useState(true);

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

  const getVideo = async (query: string) => {
    const res = await mediaRepository.getVideos(query);
    return res.length > 0 ? res[0].url : null;
  };

  const getShortVideo = async (query: string) => {
    const res = await mediaRepository.getVideos(query);
    return res.length > 0 ? res[0].url : null;
  };

  const getImage = async (query: string): Promise<string | null> => {
    const res = await mediaRepository.getImages(query, 1);
    return res.length > 0 ? res[0].url : null;
  };

  const getTeamLogo = async (teamName: string): Promise<string | null> => {
    const res = await mediaRepository.getImages(teamName, 1);
    return res.length > 0 ? res[0].url : null;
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

  const initData = useCallback(async (userId: string = '1') => {
    // Avoid double-loading or loop
    if (users.length > 0) {
      console.log("Data already loaded, skipping initData");
      return;
    }
    
    console.log("initData called with userId:", userId);
    if (!userId) userId = '1';
    setIsAppLoading(true);
    try {
      console.log("Fetching from Repository...");
      
      const [rawUsers, rawClubs, rawCourts, rawMatches, rawTournaments, rawPosts] = await Promise.all([
        DataRepository.getUsers().catch(e => { console.error("Users error:", e); return []; }),
        DataRepository.getClubs().catch(e => { console.error("Clubs error:", e); return []; }),
        DataRepository.getCourts().catch(e => { console.error("Courts error:", e); return []; }),
        DataRepository.getMatches().catch(e => { console.error("Matches error:", e); return []; }),
        DataRepository.getTournaments().catch(e => { console.error("Tournaments error:", e); return []; }),
        DataRepository.getFeed(userId).catch(e => { console.error("Feed error:", e); return []; })
      ]);

      console.log("Data fetched");

      // Set base data immediately
      setUsers(rawUsers);
      setClubs(rawClubs);
      setTournaments(rawTournaments);

      // Background hydration for media items to stay responsive
      hydrateMedia(rawPosts, 'post', rawUsers).then(setPosts).catch(e => console.error("Hydrate Feed error:", e));
      hydrateMedia(rawCourts, 'court', rawUsers).then(setCourts).catch(e => console.error("Hydrate Courts error:", e));
      hydrateMedia(rawMatches, 'match', rawUsers).then(setMatches).catch(e => console.error("Hydrate Matches error:", e));

    } catch (e) {
      console.error("Data initialization error:", e);
    } finally {
      setIsAppLoading(false);
    }
  }, [hydrateMedia, users.length]);

  useEffect(() => {
    const token = localStorage.getItem('vita_token');
    const savedUser = localStorage.getItem('vita_user');
    
    try {
      if (token && savedUser && savedUser !== 'undefined' && savedUser !== 'null') {
        const user = JSON.parse(savedUser);
        if (user && user.id) {
          initData(user.id);
        } else {
          initData('1');
        }
      } else {
        initData('1');
      }
    } catch (e) {
      console.error("Auth sync error in DataContext:", e);
      initData('1');
    }
  }, [initData, authTrigger]);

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
      getVideo, getShortVideo, getImage, getTeamLogo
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
