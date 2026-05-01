// © Yusuf Tekmil - All Rights Reserved
import { virtualLicenseBackend } from '../../backend/virtualLicenseBackend';
import { ApiAdapter } from './adapter';

/**
 * REPOSITORY LAYER
 * Purpose: The unique source of truth for data access.
 * Components call these methods without knowing IF the data is mock or real.
 */
export const DataRepository = {
  
  getFeed: async (userId: string) => {
    const response = await fetch('/api/v1/feed', { headers: { 'X-User-Id': userId } });
    const json = await response.json();
    return (json.data || []).map(ApiAdapter.adaptPost);
  },

  addLike: async (postId: string, userId: string) => {
    const response = await fetch('/api/v1/posts/' + postId + '/likes', {
        method: 'POST',
        headers: { 'X-User-Id': userId, 'Content-Type': 'application/json' }
    });
    if(!response.ok) throw new Error('Like failed');
    return true;
  },

  followUser: async (followerId: string, followingId: string) => {
    const response = await fetch('/api/v1/users/' + followingId + '/follow', {
        method: 'POST',
        headers: { 'X-User-Id': followerId }
    });
    if(!response.ok) throw new Error('Follow failed');
    return true;
  },
  
  createBooking: async (userId: string, bookingData: any) => {
    const response = await fetch('/api/v1/bookings', {
        method: 'POST',
        headers: { 'X-User-Id': userId, 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
    });
    const json = await response.json();
    if(!response.ok) throw new Error(json.error?.message || 'Booking failed');
    return json.data;
  },

  getUsers: async () => {
    const responseFetch = await fetch('/api/v1/users');
    const json = await responseFetch.json();
    return (json.data || []).map(ApiAdapter.adaptUser);
  },

  getCourts: async () => {
    const response = await fetch('/api/v1/courts');
    const json = await response.json();
    return (json.data || []).map(ApiAdapter.adaptCourt);
  },

  getMatches: async () => {
    const response = await fetch('/api/v1/matches');
    const json = await response.json();
    return (json.data || []).map(ApiAdapter.adaptMatch);
  },

  getTournaments: async () => {
    const response = await fetch('/api/v1/tournaments');
    const json = await response.json();
    return json.data || [];
  },

  getNotifications: async (userId: string) => {
    const response = await fetch(`/api/v1/notifications?userId=${userId}`);
    const json = await response.json();
    return json.data || [];
  },

  getChats: async (userId: string) => {
    const response = await fetch(`/api/v1/chats?userId=${userId}`);
    const json = await response.json();
    return (json.data || []).map((chat: any) => ({
      ...chat,
      type: chat.type as 'direct' | 'group' | 'match'
    }));
  },

  socialAction: async (actionType: string, payload: any) => {
    const response = await fetch('/api/v1/social/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType, payload })
    });
    return await response.json();
  },

  getClubs: async () => {
    const response = await fetch('/api/v1/clubs');
    const json = await response.json();
    return (json.data || []).map(ApiAdapter.adaptClub);
  },

  getLicense: async () => {
    // License check always goes thru secure virtual handshake
    const response = await virtualLicenseBackend.getLicenseInfo();
    return ApiAdapter.adaptLicense(response);
  },

  auth: {
    login: async (identifier: string, password?: string) => {
        const response = await fetch('/api/v1/auth/login', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier, password }) 
        });
        const json = await response.json();
        if(!response.ok) throw new Error(json.error?.message || 'Authentication failed');
        return {
          token: json.data.token,
          user: ApiAdapter.adaptUser(json.data.user)
        };
    },

    register: async (data: { email?: string, phone?: string, password?: string, name: string, membershipTier?: string, appRole?: string }) => {
        const response = await fetch('/api/v1/auth/register', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data) 
        });
        const json = await response.json();
        if(!response.ok) throw new Error(json.error?.message || 'Registration failed');
        return {
          token: json.data.token,
          user: ApiAdapter.adaptUser(json.data.user)
        };
    },

    resetPassword: async (identifier: string) => {
        const response = await fetch('/api/v1/auth/reset-password', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier }) 
        });
        if(!response.ok) throw new Error('Password reset failed');
        return true;
    }
  }
};
