// src/repositories/reelsRepository.ts
import { dataProvider } from '@/api/dataProvider';

export const reelsRepository = {
  getReels: async () => {
    return await dataProvider.get('/reels');
  }
};
