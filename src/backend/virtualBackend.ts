// © Yusuf Tekmil - All Rights Reserved
import { VirtualDB } from './database';
import { mapExternalApi } from './externalApis/mapExternalApi';

/**
 * VIRTUAL BACKEND (V2 - Consolidated Database)
 */

export const virtualBackend = {
  getReels: async () => ({
    data: await VirtualDB.getReels(),
    meta: {},
    error: null
  }),
  getFeed: async (userId: string) => ({
    data: await VirtualDB.getPosts(),
    meta: {},
    error: null
  }),
  getClubs: async () => ({
    data: await VirtualDB.getClubs(),
    meta: {},
    error: null
  }),
  getMapConfig: async () => ({
    data: await mapExternalApi.getMapConfig(),
    meta: {},
    error: null
  }),
  getMapFields: async () => ({
    data: await mapExternalApi.getFields(),
    meta: {},
    error: null
  }),
  getUsers: async () => ({ status: 200, data: await VirtualDB.getUsers() }),
  getCourts: async () => ({ status: 200, data: await VirtualDB.getCourts() }),
  getMatches: async () => ({ status: 200, data: await VirtualDB.getMatches() }),
  getTournaments: async () => ({ status: 200, data: await VirtualDB.getTournaments() }),
  getNotifications: async (userId: string) => ({ status: 200, data: [] }),
  getChats: async (userId: string) => ({ status: 200, data: [] }),
  executeAction: async (actionType: string, payload: any) => ({ status: 200, success: true }),
  login: async (identifier: string, password?: string) => {
    const users = await VirtualDB.getUsers();
    
    const normalizedIdentifier = identifier.trim().toLowerCase();
    
    // Check if identifying by email or phone (using email or phone fields if they exist)
    const user = users.find((u: any) => {
      const emailMatch = u.email && u.email.toLowerCase() === normalizedIdentifier;
      const phoneMatch = u.phone && u.phone === normalizedIdentifier;
      const usernameMatch = u.username && u.username.toLowerCase() === normalizedIdentifier;
      return emailMatch || phoneMatch || usernameMatch;
    });
    
    if (!user) return { status: 401, error: 'Bu bilgilere ait kullanıcı bulunamadı.' };
    
    // If password is provided, we should check it. But our VirtualDB users may not have a password field.
    // For test users, we assume password is 'vita123'. 
    // In a real app we'd verify the hash.
    if (password && password !== 'vita123') {
       return { status: 401, error: 'Geçersiz şifre.' };
    }
    
    return { status: 200, data: { token: 'token_' + user.id, user } };
  },

  register: async (data: { email?: string, phone?: string, password?: string, name: string, membershipTier?: string, appRole?: string }) => {
     // A mock register call
     let role = 'user';
     let panelType = 'UserPanel';
     if (['Scout', 'Coach', 'Referee', 'Doctor'].includes(data.appRole || '')) {
       panelType = 'ExpertPanel';
     } else if (['ClubManager', 'FacilityManager', 'EventManager'].includes(data.appRole || '')) {
       role = 'owner';
       panelType = 'BusinessAdminPanel';
     } else if (data.appRole === 'Sponsor') {
       role = 'sponsor';
       panelType = 'BusinessAdminPanel';
     }

     const newUser = {
       id: 'NewUser_' + Date.now(),
       name: data.name,
       email: data.email || `${data.phone}@vita.com`,
       phone: data.phone || '',
       role: role,
       panelType: panelType,
       appRole: data.appRole || 'Athlete',
       isVerified: false,
       avatar: 'https://i.pravatar.cc/150?u=' + Date.now(),
       branch: 'Football',
       rank: 'BRONZE',
       xp: 0,
       level: 'Beginner',
       location: 'Unknown',
       followers: [],
       following: [],
       bio: 'Yeni katıldı.',
       VtCoinBalance: 0,
       followedClubs: [],
       clubMemberships: [],
       transactions: [],
       savedPosts: [],
       membershipTier: data.membershipTier || 'Standart'
     };
     // In a real app we'd save to DB. For now return it.
     return { status: 200, data: { token: 'token_' + newUser.id, user: newUser } };
  },

  resetPassword: async (identifier: string) => {
    const users = await VirtualDB.getUsers();
    const normalizedIdentifier = identifier.trim().toLowerCase();
    
    const user = users.find((u: any) => {
      const emailMatch = u.email && u.email.toLowerCase() === normalizedIdentifier;
      const phoneMatch = u.phone && u.phone === normalizedIdentifier;
      return emailMatch || phoneMatch;
    });
    
    if (user) {
      return { status: 200, success: true };
    }
    return { status: 404, error: 'Kullanıcı bulunamadı.' };
  }
};
