// src/repositories/feedRepository.ts
import { DataRepository } from '@/services/api/repository';

export const feedRepository = {
  getFeed: async (userId: string) => {
    return await DataRepository.getFeed(userId);
  }
};
