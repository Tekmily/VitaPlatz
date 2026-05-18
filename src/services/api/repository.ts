// © Yusuf Tekmil - All Rights Reserved
import { ApiAdapter } from './adapter';
import axios from 'axios';
import { COURTS, USERS, POSTS, MATCHS, TOURNAMENTS, CHATS } from '@/constants/appData';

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
      const response = await axios.get(`${API_BASE}/posts/feed?size=50`);
      if (response.data && response.data.content) {
        return response.data.content.map((p: any) => ApiAdapter.adaptPost(p));
      }
      return POSTS;
    } catch (err) {
      console.error("Feed API Error:", err);
      return POSTS;
    }
  },

  getFollowingPosts: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/posts/following/${userId}`);
      return {
        ...response.data,
        content: response.data.content.map((p: any) => ApiAdapter.adaptPost(p))
      };
    } catch (err: any) {
      console.error("Get Following Posts Error:", err);
      throw new Error(err.response?.data?.error || "Takip edilen içerikler yüklenemedi.");
    }
  },

  getStories: async () => {
    try {
      const response = await axios.get(`${API_BASE}/posts/stories`);
      if (response.data) {
        return response.data.map((p: any) => ApiAdapter.adaptPost(p));
      }
      return [];
    } catch (err) {
      console.error("Stories API Error:", err);
      return [];
    }
  },

  createPost: async (postData: any) => {
    try {
      const response = await axios.post(`${API_BASE}/posts`, postData);
      return ApiAdapter.adaptPost(response.data);
    } catch (err: any) {
      console.error("Create Post Error:", err);
      throw new Error(err.response?.data?.error || "Paylaşım yapılamadı.");
    }
  },

  getUsers: async () => {
    console.log("DataRepository.getUsers called, DataRepository:", DataRepository);
    try {
      const response = await axios.get(`${API_BASE}/users`);
      if (response.data) {
        return response.data.map((u: any) => ApiAdapter.adaptUser(u));
      }
      return USERS;
    } catch (err) {
      console.error("Users API Error:", err);
      return USERS;
    }
  },

  getCourts: async () => {
    try {
      const response = await axios.get(`${API_BASE}/courts`);
      const courts = response.data.map((c: any) => ApiAdapter.adaptCourt(c));
      return courts.length > 0 ? courts : COURTS;
    } catch (err) {
      console.error("Courts API Error:", err);
      return COURTS;
    }
  },

  getMatches: async () => {
    try {
      const response = await axios.get(`${API_BASE}/matches`);
      const matches = response.data.map((match: any) => ApiAdapter.adaptMatch(match));
      return matches.length > 0 ? matches : MATCHS;
    } catch (err) {
      console.error("Matches API Error:", err);
      return MATCHS;
    }
  },

  registerForTournament: async (tournamentId: string, userId: string) => {
    try {
      const response = await axios.post(`${API_BASE}/tournaments/${tournamentId}/register`, { userId });
      return response.data;
    } catch (err: any) {
      console.error("Tournament Registration Error:", err);
      throw new Error(err.response?.data?.error || "Turnuvaya kayıt başarısız oldu.");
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

  updateTournament: async (id: string, data: any) => {
    try {
      const response = await axios.put(`${API_BASE}/tournaments/${id}`, data);
      return response.data;
    } catch (err) {
      console.error("Update Tournament Error:", err);
      throw err;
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
      return response.data.length > 0 ? response.data : CHATS;
    } catch (err) {
      return CHATS;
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

  getSocialState: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/social/state/${userId}`);
      return response.data;
    } catch (err) {
      return {
        following: [],
        followedClubs: [],
        followedTournaments: [],
        followedCourts: [],
        clubMemberships: []
      };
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
    } catch (err: any) {
      console.error("Booking Error:", err);
      throw new Error(err.response?.data?.error || "Rezervasyon başarısız.");
    }
  },

  getBookings: async (userId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/bookings/user/${userId}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (err) {
      console.error("Get Bookings Error:", err);
      return [];
    }
  },

  getAllBookings: async () => {
    try {
      const response = await axios.get(`${API_BASE}/bookings`);
      return Array.isArray(response.data) ? response.data : [];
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

  getClubMessages: async (clubId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/clubs/${clubId}/messages`);
      return response.data;
    } catch (err) {
      console.error("Get Club Messages Error:", err);
      return [];
    }
  },

  sendClubMessage: async (clubId: string, userId: string, content: string) => {
    try {
      const response = await axios.post(`${API_BASE}/clubs/${clubId}/messages`, { userId, content });
      return response.data;
    } catch (err: any) {
      console.error("Send Club Message Error:", err);
      throw new Error(err.response?.data?.error || "Mesaj gönderilemedi.");
    }
  },

  getTournamentMatches: async (tournamentId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/tournaments/${tournamentId}/matches`);
      return response.data;
    } catch (err) {
      console.error("Get Tournament Matches Error:", err);
      return [];
    }
  },

  addTournamentMatch: async (tournamentId: string, matchData: any) => {
    try {
      const response = await axios.post(`${API_BASE}/tournaments/${tournamentId}/matches`, matchData);
      return response.data;
    } catch (err) {
      console.error("Add Tournament Match Error:", err);
      return null;
    }
  },

  likePost: async (postId: string, userId: string) => {
    try {
      const response = await axios.post(`${API_BASE}/posts/${postId}/like`, { userId });
      if (response.data) {
        return ApiAdapter.adaptPost(response.data);
      }
      return null;
    } catch (err: any) {
      console.error("Like Error:", err);
      throw new Error(err.response?.data?.error || "Beğeni işlemi başarısız.");
    }
  },

  savePost: async (postId: string, userId: string) => {
    try {
      const response = await axios.post(`${API_BASE}/posts/${postId}/save`, { userId });
      if (response.data) {
        return ApiAdapter.adaptPost(response.data);
      }
      return null;
    } catch (err: any) {
      console.error("Save Error:", err);
      throw new Error(err.response?.data?.error || "Kaydetme işlemi başarısız.");
    }
  },

  repostPost: async (postId: string, userId: string) => {
    try {
      const response = await axios.post(`${API_BASE}/posts/${postId}/repost`, { userId });
      if (response.data) {
        return ApiAdapter.adaptPost(response.data);
      }
      return null;
    } catch (err: any) {
      console.error("Repost Error:", err);
      throw new Error(err.response?.data?.error || "Yeniden paylaşım başarısız.");
    }
  },

  sharePostToStory: async (postId: string, userId: string) => {
    try {
      const response = await axios.post(`${API_BASE}/posts/${postId}/share-story`, { userId });
      if (response.data) {
        return ApiAdapter.adaptPost(response.data);
      }
      return null;
    } catch (err: any) {
      console.error("Share Story Error:", err);
      throw new Error(err.response?.data?.error || "Hikayeye ekleme başarısız.");
    }
  },

  getMatchComments: async (matchId: string) => {
    try {
      const response = await axios.get(`${API_BASE}/matches/${matchId}/comments`);
      return response.data;
    } catch (err) {
      console.error("Get Match Comments Error:", err);
      return [];
    }
  },

  addMatchComment: async (matchId: string, userId: string, content: string) => {
    try {
      const response = await axios.post(`${API_BASE}/matches/${matchId}/comments`, { userId, content });
      return response.data;
    } catch (err: any) {
      console.error("Add Match Comment Error:", err);
      throw new Error(err.response?.data?.error || "Yorum eklenemedi.");
    }
  },

  deleteMatchComment: async (commentId: string, userId: string) => {
    try {
      await axios.delete(`${API_BASE}/matches/comments/${commentId}?userId=${userId}`);
      return true;
    } catch (err: any) {
      console.error("Delete Match Comment Error:", err);
      throw new Error(err.response?.data?.error || "Yorum silinemedi.");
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

    oauthConnect: async (provider: string, code: string) => {
      try {
        const response = await axios.post(`${API_BASE}/auth/oauth-callback`, { provider, code });
        return {
          token: response.data.token,
          user: ApiAdapter.adaptUser(response.data.user)
        };
      } catch (err: any) {
        throw new Error(err.response?.data?.error || "OAuth girişi başarısız oldu.");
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


