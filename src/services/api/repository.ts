// © Yusuf Tekmil - All Rights Reserved
import { ApiAdapter } from './adapter';
import { USERS, POSTS, COURTS, MATCHS, TOURNAMENTS, CLUBS } from '../../constants/appData';
import axios from 'axios';

/**
 * REPOSITORY LAYER - SQL BACKEND INTEGRATION
 * Purpose: Direct communication with Node.js/Express + SQLite backend.
 */

const API_BASE = '/api/v1';

export const DataRepository = {
  
  getFeed: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/posts?size=50`);
      // Spring Data Page object has a 'content' field
      if (response.data && response.data.content) {
        return response.data.content.map((p: any) => ApiAdapter.adaptPost(p));
      }
      return POSTS.map(post => ApiAdapter.adaptPost(post as any));
    } catch (err) {
      console.error("Feed API Error:", err);
      return POSTS.map(post => ApiAdapter.adaptPost(post as any));
    }
  },

  createPost: async (postData: any) => {
    try {
      const response = await axios.post(`${API_BASE}/posts`, postData);
      return ApiAdapter.adaptPost(response.data);
    } catch (err) {
      console.error("Create Post Error:", err);
      return null;
    }
  },

  getUsers: async () => {
    try {
      const response = await axios.get(`${API_BASE}/users`);
      if (response.data && response.data.length > 0) {
        return response.data.map((u: any) => ApiAdapter.adaptUser(u));
      }
      return USERS.map(user => ApiAdapter.adaptUser(user as any));
    } catch (err) {
      console.error("Users API Error:", err);
      return USERS.map(user => ApiAdapter.adaptUser(user as any));
    }
  },

  getCourts: async () => {
    try {
      const response = await axios.get(`${API_BASE}/courts`);
      if (response.data && response.data.length > 0) {
        return response.data.map((c: any) => ApiAdapter.adaptCourt(c));
      }
      return COURTS.map(court => ApiAdapter.adaptCourt(court as any));
    } catch (err) {
      return COURTS.map(court => ApiAdapter.adaptCourt(court as any));
    }
  },

  getMatches: async () => {
    try {
      const response = await axios.get(`${API_BASE}/matches`);
      return response.data.map((match: any) => ApiAdapter.adaptMatch(match));
    } catch (err) {
      return MATCHS.map(match => ApiAdapter.adaptMatch(match as any));
    }
  },

  getTournaments: async () => {
    try {
      const response = await axios.get(`${API_BASE}/tournaments`);
      return response.data;
    } catch (err) {
      return TOURNAMENTS;
    }
  },

  getNotifications: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/notifications/${userId}`);
      return response.data;
    } catch (err) {
      return [];
    }
  },

  markNotificationAsRead: async (notificationId: string) => {
    try {
      const response = await axios.patch(`${API_BASE}/notifications/${notificationId}/read`);
      return response.data;
    } catch (err) {
      return null;
    }
  },

  getChats: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/chats/${userId}`);
      return response.data;
    } catch (err) {
      return [];
    }
  },

  patchUser: async (userId: string, updates: any) => {
    try {
      const response = await axios.patch(`${API_BASE}/users/${userId}`, updates);
      return ApiAdapter.adaptUser(response.data);
    } catch (err: any) {
      throw new Error(err.response?.data?.error || "Kullanıcı güncellenemedi.");
    }
  },

  socialAction: async (actionType: string, payload: any) => {
    console.log(`Social action ${actionType} executed`, payload);
    return { success: true };
  },

  getLicense: async () => {
    return {
      id: 'LIC-VITA-2024',
      type: 'PRO',
      expiresAt: '2025-12-31',
      isValid: true
    };
  },

  createBooking: async (bookingData: any) => {
    try {
      const response = await axios.post(`${API_BASE}/bookings`, bookingData);
      return response.data;
    } catch (err) {
      console.error("Booking Error:", err);
      return null;
    }
  },

  getBookings: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/bookings/${userId}`);
      return response.data;
    } catch (err) {
      console.error("Get Bookings Error:", err);
      return [];
    }
  },

  getClubs: async () => {
    try {
      return CLUBS.map(club => ApiAdapter.adaptClub(club as any));
    } catch (err) {
      return CLUBS.map(club => ApiAdapter.adaptClub(club as any));
    }
  },

  likePost: async (postId: string, userId: string) => {
    try {
      const response = await axios.post(`${API_BASE}/posts/${postId}/like`, { userId });
      if (response.data) {
        return ApiAdapter.adaptPost(response.data);
      }
      return null;
    } catch (err) {
      console.error("Like Error:", err);
      return null;
    }
  },

  auth: {
    login: async (identifier: string, password?: string) => {
      try {
        const response = await axios.post(`${API_BASE}/auth/login`, { identifier, password });
        return {
          token: response.data.token,
          user: ApiAdapter.adaptUser(response.data.user)
        };
      } catch (err: any) {
        throw new Error(err.response?.data?.error || "Giriş başarısız oldu.");
      }
    },

    register: async (payload: any) => {
      try {
        const response = await axios.post(`${API_BASE}/auth/register`, payload);
        return {
          token: response.data.token,
          user: ApiAdapter.adaptUser(response.data.user)
        };
      } catch (err: any) {
        throw new Error(err.response?.data?.error || "Kayıt başarısız oldu.");
      }
    },

    checkUsername: async (username: string) => {
      try {
        const response = await axios.post(`${API_BASE}/auth/check-username`, { username });
        return response.data;
      } catch (err: any) {
        throw new Error(err.response?.data?.error || "Kullanıcı adı kontrol edilemedi.");
      }
    },

    logout: async () => {
      // Local clean logic
    },

    resetPassword: async (identifier: string) => {
      try {
        const response = await axios.post(`${API_BASE}/auth/reset-password`, { identifier });
        return response.data;
      } catch (err: any) {
        throw new Error(err.response?.data?.error || "Şifre sıfırlama talebi gönderilemedi.");
      }
    }
  }
};

