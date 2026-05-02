// src/repositories/feedRepository.ts
import { dataProvider } from '@/api/dataProvider';

export const feedRepository = {
  getFeed: async () => {
    return await dataProvider.get('/feed');
  }
};
