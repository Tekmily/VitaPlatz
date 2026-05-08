// © Yusuf Tekmil - All Rights Reserved
import { ApiAdapter } from './adapter';
import axios from 'axios';

/**
 * REPOSITORY LAYER - SQL BACKEND INTEGRATION
 * Purpose: Direct communication with Node.js/Express + SQL backend.
 */

const API_BASE = '/api/v1';

export const DataRepository = {
  
  wallet: {
    getBalance: async () => {
      try {
        const response = await axios.get(`${API_BASE}/wallet/balance`);
        return response.data.balance;
      } catch (e) {
        console.error("Get Wallet Balance Error: ", e);
        return 0;
      }
    },
    getTransactions: async () => {
      try {
        const response = await axios.get(`${API_BASE}/wallet/transactions`);
        return response.data;
      } catch (e) {
        console.error("Get Wallet Transactions Error: ", e);
        return [];
      }
    },
    processTransaction: async (amount: number, description: string, type: string) => {
      try {
        const response = await axios.post(`${API_BASE}/wallet/transaction`, {
          amount, description, type
        });
        return response.data;
      } catch (e: any) {
        console.error("Process Transaction Error: ", e);
        throw new Error(e.response?.data?.error || "Transfer başarısız");
      }
    }
  },

  getFeed: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/posts?size=50`);
      if (response.data && response.data.content) {
        return response.data.content.map((p: any) => ApiAdapter.adaptPost(p));
      }
      return [];
    } catch (err) {
      console.error("Feed API Error:", err);
      return [];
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
      if (response.data) {
        return response.data.map((u: any) => ApiAdapter.adaptUser(u));
      }
      return [];
    } catch (err) {
      console.error("Users API Error:", err);
      return [];
    }
  },

  getCourts: async () => {
    try {
      const response = await axios.get(`${API_BASE}/courts`);
      return response.data.map((c: any) => ApiAdapter.adaptCourt(c));
    } catch (err) {
      console.error("Courts API Error:", err);
      return [];
    }
  },

  getMatches: async () => {
    try {
      const response = await axios.get(`${API_BASE}/matches`);
      return response.data.map((match: any) => ApiAdapter.adaptMatch(match));
    } catch (err) {
      console.error("Matches API Error:", err);
      return [];
    }
  },

  getTournaments: async () => {
    try {
      const response = await axios.get(`${API_BASE}/tournaments`);
      return response.data;
    } catch (err) {
      return [];
    }
  },

  getNotifications: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/notifications/user/${userId}`);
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
    try {
      const response = await axios.post(`${API_BASE}/social/action`, { actionType, ...payload });
      return response.data;
    } catch (err) {
      return { success: false };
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
      const response = await axios.get(`${API_BASE}/bookings/user/${userId}`);
      return response.data;
    } catch (err) {
      console.error("Get Bookings Error:", err);
      return [];
    }
  },

  getAllBookings: async () => {
    try {
      const response = await axios.get(`${API_BASE}/bookings`);
      return response.data;
    } catch (err) {
      console.error("GetAll Bookings Error:", err);
      return [];
    }
  },

  getClubs: async () => {
    try {
      const response = await axios.get(`${API_BASE}/clubs`);
      return response.data.map((club: any) => ApiAdapter.adaptClub(club));
    } catch (err) {
      return [];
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
      localStorage.removeItem('v_token');
      localStorage.removeItem('v_user');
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


