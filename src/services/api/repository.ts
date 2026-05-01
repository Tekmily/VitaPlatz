// © Yusuf Tekmil - All Rights Reserved
import { virtualBackend } from '../../backend/virtualBackend';
import { virtualLicenseBackend } from '../../backend/virtualLicenseBackend';
import { dataProvider } from '../../api/dataProvider';
import { ApiAdapter } from './adapter';

/**
 * CONFIGURATION
 * Toggle this to 'true' to use real Java Backend API calls.
 */
const USE_REAL_BACKEND = true;

/**
 * REPOSITORY LAYER
 * Purpose: The unique source of truth for data access.
 * Components call these methods without knowing IF the data is mock or real.
 */
export const DataRepository = {
  
  getFeed: async (userId: string) => {
    let responseData;
    if (USE_REAL_BACKEND) {
        const response = await fetch('/api/v1/feed', { headers: { 'X-User-Id': userId } });
        const json = await response.json();
        responseData = json.data;
    } else {
        const response = await dataProvider.get('/feed', { userId });
        responseData = response.data;
    }
    
    // Adapt raw data to system Post type
    return (responseData || []).map(ApiAdapter.adaptPost);
  },

  addLike: async (postId: string, userId: string) => {
    if (USE_REAL_BACKEND) {
        const response = await fetch('/api/v1/posts/' + postId + '/likes', {
            method: 'POST',
            headers: { 'X-User-Id': userId, 'Content-Type': 'application/json' }
        });
        if(!response.ok) throw new Error('Like failed');
        return true;
    }
    return true; // Virtual
  },

  followUser: async (followerId: string, followingId: string) => {
    if (USE_REAL_BACKEND) {
        const response = await fetch('/api/v1/users/' + followingId + '/follow', {
            method: 'POST',
            headers: { 'X-User-Id': followerId }
        });
        if(!response.ok) throw new Error('Follow failed');
        return true;
    }
    return true; // Virtual
  },
  
  createBooking: async (userId: string, bookingData: any) => {
    if (USE_REAL_BACKEND) {
        const response = await fetch('/api/v1/bookings', {
            method: 'POST',
            headers: { 'X-User-Id': userId, 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });
        const json = await response.json();
        if(!response.ok) throw new Error(json.error?.message || 'Booking failed');
        return json.data;
    }
    return {}; // Virtual
  },

  getUsers: async () => {
    let response;
    if (USE_REAL_BACKEND) {
        const responseFetch = await fetch('/api/v1/users');
        const json = await responseFetch.json();
        return (json.data || []).map(ApiAdapter.adaptUser);
    } else {
        response = await virtualBackend.getUsers();
    }
    return (response.data || []).map(ApiAdapter.adaptUser);
  },

  getCourts: async () => {
    let response;
    if (USE_REAL_BACKEND) {
      response = { data: [] };
    } else {
      response = await virtualBackend.getCourts();
    }
    return (response.data || []).map(ApiAdapter.adaptCourt);
  },

  getMatches: async () => {
    let response;
    if (USE_REAL_BACKEND) {
      response = { data: [] };
    } else {
      response = await virtualBackend.getMatches();
    }
    return (response.data || []).map(ApiAdapter.adaptMatch);
  },

  getTournaments: async () => {
    let response;
    if (USE_REAL_BACKEND) {
      response = { data: [] };
    } else {
      response = await virtualBackend.getTournaments();
    }
    // No specific adapter needed yet if it's generic, but good to have
    return response.data || [];
  },

  getNotifications: async (userId: string) => {
    const response = await virtualBackend.getNotifications(userId);
    return response.data || [];
  },

  getChats: async (userId: string) => {
    const response = await virtualBackend.getChats(userId);
    return (response.data || []).map((chat: any) => ({
      ...chat,
      type: chat.type as 'direct' | 'group' | 'match'
    }));
  },

  socialAction: async (actionType: string, payload: any) => {
    const response = await virtualBackend.executeAction(actionType, payload);
    return response;
  },

  getClubs: async () => {
    let response;
    if (USE_REAL_BACKEND) {
      response = { data: [] };
    } else {
      response = await virtualBackend.getClubs();
    }
    return (response.data || []).map(ApiAdapter.adaptClub);
  },

  getLicense: async () => {
    // License check always goes thru secure virtual handshake
    const response = await virtualLicenseBackend.getLicenseInfo();
    return ApiAdapter.adaptLicense(response);
  },

  auth: {
    login: async (identifier: string, password?: string) => {
      let result;
      if (USE_REAL_BACKEND) {
        const response = await fetch('/api/v1/auth/login', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier, password }) 
        });
        const json = await response.json();
        if(!response.ok) throw new Error(json.error?.message || 'Authentication failed');
        result = { token: json.data.token, user: json.data.user };
      } else {
        const response = await virtualBackend.login(identifier, password);
        if (response.status === 200) {
            result = { token: response.data.token, user: ApiAdapter.adaptUser(response.data.user) };
        } else {
            throw new Error(response.error || 'Authentication failed');
        }
      }
      return {
          token: result.token,
          user: ApiAdapter.adaptUser(result.user)
      };
    },

    register: async (data: { email?: string, phone?: string, password?: string, name: string, membershipTier?: string, appRole?: string }) => {
      let response;
      if (USE_REAL_BACKEND) {
        response = { data: null };
      } else {
        response = await virtualBackend.register(data);
      }
      
      if (response.status === 200) {
        return {
          token: response.data.token,
          user: ApiAdapter.adaptUser(response.data.user)
        };
      }
      throw new Error(response.error || 'Registration failed');
    },

    resetPassword: async (identifier: string) => {
      let response;
      if (USE_REAL_BACKEND) {
        response = { success: true };
      } else {
        response = await virtualBackend.resetPassword(identifier);
      }
      
      if (response.status === 200) {
        return true;
      }
      throw new Error(response.error || 'Password reset failed');
    }
  }
};
