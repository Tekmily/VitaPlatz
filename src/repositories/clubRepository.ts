// src/repositories/clubRepository.ts
import { dataProvider } from '@/api/dataProvider';

export const clubRepository = {
  getClubs: async () => {
    return await dataProvider.get('/clubs');
  }
};
