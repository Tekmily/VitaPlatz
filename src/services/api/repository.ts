// © Yusuf Tekmil - All Rights Reserved
import { virtualBackend } from '../../backend/virtualBackend';
import { virtualLicenseBackend } from '../../backend/virtualLicenseBackend';
import { dataProvider } from '../../api/dataProvider';
import { ApiAdapter } from './adapter';

/**
 * CONFIGURATION
 * Toggle this to 'true' to use real Java Backend API calls.
 */
const USE_REAL_BACKEND = false;

/**
 * REPOSITORY LAYER
 * Purpose: The unique source of truth for data access.
 * Components call these methods without knowing IF the data is mock or real.
 */
export const DataRepository = {
  
  getFeed: async (userId: string) => {
    let response;
    if (USE_REAL_BACKEND) {
      response = { data: [] }; // Placeholder for real logic
    } else {
      response = await dataProvider.get('/feed', { userId });
    }
    
    // Adapt raw data to system Post type
    return (response.data || []).map(ApiAdapter.adaptPost);
  },

  getUsers: async () => {
    let response;
    if (USE_REAL_BACKEND) {
      // response = await fetch('/api/v1/users').then(r => r.json());
      response = { data: [] };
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
    login: async (email: string) => {
      let response;
      if (USE_REAL_BACKEND) {
        // response = await fetch('/api/v1/auth/login', { method: 'POST', body: JSON.stringify({ email }) }).then(r => r.json());
        response = { data: null };
      } else {
        response = await virtualBackend.login(email);
      }
      
      if (response.status === 200) {
        return {
          token: response.data.token,
          user: ApiAdapter.adaptUser(response.data.user)
        };
      }
      throw new Error(response.error || 'Authenication failed');
    }
  }
};
