// src/repositories/clubRepository.ts
import { DataRepository } from '@/services/api/repository';

export const clubRepository = {
  getClubs: async () => {
    return await DataRepository.getClubs();
  }
};
