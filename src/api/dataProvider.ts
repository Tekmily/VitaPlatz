// src/api/dataProvider.ts
import { virtualBackend } from '@/backend/virtualBackend';

export const dataProvider = {
  get: async (endpoint: string, params?: any) => {
    switch (endpoint) {
      case '/reels': return await virtualBackend.getReels();
      case '/feed': return await virtualBackend.getFeed(params?.userId || '1');
      case '/clubs': return await virtualBackend.getClubs();
      case '/map/config': return await virtualBackend.getMapConfig();
      case '/map/fields': return await virtualBackend.getMapFields();
      default: throw new Error(`Unknown endpoint: ${endpoint}`);
    }
  }
};
