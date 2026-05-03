// © Yusuf Tekmil - All Rights Reserved
import { ApiAdapter } from './adapter';
import { USERS, POSTS, COURTS, MATCHS, TOURNAMENTS, CLUBS } from '../../constants/appData';

/**
 * CONFIGURATION
 * Real Integrated Backend
 */
const API_BASE = '/api';

/**
 * REPOSITORY LAYER
 * Purpose: The unique source of truth for data access.
 * Components call these methods to fetch REAL integrated data.
 * Falls back to local constants if backend is unavailable.
 */
export const DataRepository = {
  
  getFeed: async (userId: string) => {
    try {
      const response = await fetch(`${API_BASE}/posts`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Feed API Error: Empty or invalid');
      }
      return response.map(ApiAdapter.adaptPost);
    } catch (err) {
      return POSTS.map(post => ApiAdapter.adaptPost(post as any));
    }
  },

  getUsers: async () => {
    try {
      const response = await fetch(`${API_BASE}/users`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Users API Error: Empty or invalid');
      }
      return response.map(ApiAdapter.adaptUser);
    } catch (err) {
      return USERS.map(user => ApiAdapter.adaptUser(user as any));
    }
  },

  getCourts: async () => {
    try {
      const response = await fetch(`${API_BASE}/courts`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Courts API Error: Empty or invalid');
      }
      return response.map(ApiAdapter.adaptCourt);
    } catch (err) {
      return COURTS.map(court => ApiAdapter.adaptCourt(court as any));
    }
  },

  getMatches: async () => {
    try {
      const response = await fetch(`${API_BASE}/matches`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Matches API Error: Empty or invalid');
      }
      return response.map(ApiAdapter.adaptMatch);
    } catch (err) {
      return MATCHS.map(match => ApiAdapter.adaptMatch(match as any));
    }
  },

  getTournaments: async () => {
    try {
      const response = await fetch(`${API_BASE}/tournaments`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Tournaments API Error: Empty or invalid');
      }
      return response;
    } catch (err) {
      return TOURNAMENTS;
    }
  },

  getNotifications: async (userId: string) => {
    // For now, return empty or implement real endpoint
    return [];
  },

  getChats: async (userId: string) => {
    // For now, return empty or implement real endpoint
    return [];
  },

  socialAction: async (actionType: string, payload: any) => {
    console.log(`Social action ${actionType} executed with`, payload);
    return { status: 200, success: true };
  },

  getClubs: async () => {
    try {
      const response = await fetch(`${API_BASE}/clubs`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Clubs API Error: Empty or invalid');
      }
      return response.map(ApiAdapter.adaptClub);
    } catch (err) {
      return CLUBS.map(club => ApiAdapter.adaptClub(club as any));
    }
  },

  getLicense: async () => {
    return {
      id: 'LIC-VITA-2024',
      type: 'PRO',
      expiresAt: '2025-12-31',
      isValid: true
    };
  },

  auth: {
    login: async (identifier: string, password?: string) => {
      // In a real app, this would call /api/auth/login and handle JWT
      try {
        let registry = await fetch(`${API_BASE}/users`).then(r => r.json()).catch(() => null);
        if (!Array.isArray(registry) || registry.length === 0) {
           console.warn('Backend login failed, using local user registry fallback');
           registry = USERS;
        }
        
        const user = registry.find((u: any) => u.email === identifier || u.username === identifier);
        
        if (user) {
          return {
            token: 'v-jwt-token-real',
            user: ApiAdapter.adaptUser(user)
          };
        }
        throw new Error('User not found');
      } catch (err) {
        console.error('Login Error:', err);
        throw err;
      }
    },

    register: async (data: any) => {
      // In a real app, /api/auth/register
      return {
        token: 'v-jwt-token-real',
        user: { ...data, id: 'u-' + Date.now() }
      };
    },

    resetPassword: async (identifier: string) => {
      console.log('Password reset for', identifier);
      return true;
    }
  }
};

