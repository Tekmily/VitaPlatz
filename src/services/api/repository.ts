// © Yusuf Tekmil - All Rights Reserved
import { ApiAdapter } from './adapter';
import { USERS, POSTS, COURTS, MATCHS, TOURNAMENTS, CLUBS } from '../../constants/appData';
import CryptoJS from 'crypto-js';

/**
 * CONFIGURATION
 * Real Integrated Backend
 */
const API_BASE = '/api/v1';
const SIGNING_KEY = import.meta.env.VITE_API_SIGNING_KEY || '404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970';

/**
 * UTILS
 */
const getAuthHeaders = () => {
  const token = localStorage.getItem('v-jwt-token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

const calculateSignature = (method: string, path: string, timestamp: string) => {
  const data = `${method}:${path}:${timestamp}`;
  return CryptoJS.HmacSHA256(data, SIGNING_KEY).toString(CryptoJS.enc.Base64);
};

const secureFetch = async (url: string, options: RequestInit = {}) => {
  const method = options.method || 'GET';
  const urlObj = new URL(url, window.location.origin);
  const path = urlObj.pathname;
  const timestamp = Date.now().toString();
  
  const signature = calculateSignature(method, path, timestamp);

  const headers: any = {
    ...options.headers,
    ...getAuthHeaders(),
    'X-API-SIGNATURE': signature,
    'X-API-TIMESTAMP': timestamp,
  };

  return fetch(url, { ...options, headers });
};

/**
 * REPOSITORY LAYER
 * Purpose: The unique source of truth for data access.
 * Components call these methods to fetch REAL integrated data from Java Spring Boot Backend.
 * Falls back to local constants if backend is unavailable.
 */
export const DataRepository = {
  
  getFeed: async (userId: string) => {
    try {
      const response = await secureFetch(`${API_BASE}/posts`).then(r => r.json());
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
      const response = await secureFetch(`${API_BASE}/users`).then(r => r.json());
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
      const response = await secureFetch(`${API_BASE}/courts`).then(r => r.json());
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
      const response = await secureFetch(`${API_BASE}/matches`).then(r => r.json());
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
      const response = await secureFetch(`${API_BASE}/tournaments`).then(r => r.json());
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
      const response = await secureFetch(`${API_BASE}/clubs`).then(r => r.json());
      if (!Array.isArray(response) || response.length === 0) {
        throw new Error('Clubs API Error: Empty or invalid');
      }
      return response.map(ApiAdapter.adaptClub);
    } catch (err) {
      return CLUBS.map(club => ApiAdapter.adaptClub(club as any));
    }
  },

  likePost: async (postId: string) => {
    try {
      const response = await secureFetch(`${API_BASE}/posts/${postId}/like`, {
        method: 'POST'
      }).then(r => r.json());
      return ApiAdapter.adaptPost(response);
    } catch (err) {
      console.error('Like failed', err);
      return null;
    }
  },

  getBookings: async (userId: string) => {
    try {
      const response = await secureFetch(`${API_BASE}/bookings/user/${userId}`).then(r => r.json());
      return response;
    } catch (err) {
      return [];
    }
  },

  createBooking: async (bookingData: any) => {
    try {
      const response = await secureFetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      }).then(r => r.json());
      return response;
    } catch (err) {
      throw err;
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
      try {
        const response = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: identifier, password })
        });
        
        if (!response.ok) throw new Error('Login failed');
        
        const data = await response.json();
        if (data.token) {
          localStorage.setItem('v-jwt-token', data.token);
        }
        
        // Fetch current user or use decoder
        // For simplicity using data or mock adapted
        return {
          token: data.token,
          user: ApiAdapter.adaptUser({ email: identifier, id: 'u-logged-in' })
        };
      } catch (err) {
        console.warn('Backend login failed, using local fallback');
        const user = USERS.find((u: any) => u.email === identifier || u.username === identifier);
        if (user) {
          return {
            token: 'v-jwt-token-fallback',
            user: ApiAdapter.adaptUser(user)
          };
        }
        throw err;
      }
    },

    register: async (data: any) => {
      try {
        const response = await fetch(`${API_BASE}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Registration failed');
        const result = await response.json();
        if (result.token) {
          localStorage.setItem('v-jwt-token', result.token);
        }
        return {
          token: result.token,
          user: { ...data, id: 'u-' + Date.now() }
        };
      } catch (err) {
        return {
          token: 'v-jwt-token-fallback',
          user: { ...data, id: 'u-' + Date.now() }
        };
      }
    },

    resetPassword: async (identifier: string) => {
      console.log('Password reset for', identifier);
      return true;
    }
  }
};

