// src/api/dataProvider.ts
import { apiBackend } from '@/backend/apiBackend';

export const dataProvider = {
  get: async (endpoint: string, params?: any) => {
    switch (endpoint) {
      case '/reels': return await apiBackend.getReels();
      case '/feed': return await apiBackend.getFeed(params?.userId || '1');
      case '/clubs': return await apiBackend.getClubs();
      case '/map/config': return await apiBackend.getMapConfig();
      case '/map/fields': return await apiBackend.getMapFields();
      default: throw new Error(`Unknown endpoint: ${endpoint}`);
    }
  }
};
