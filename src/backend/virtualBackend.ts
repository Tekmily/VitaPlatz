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
  login: async (email: string) => {
    const users = await VirtualDB.getUsers();
    const user = users.find((u: any) => u.email === email);
    if (!user) return { status: 401, error: 'User not found' };
    return { status: 200, data: { token: 'token', user } };
  }
};
