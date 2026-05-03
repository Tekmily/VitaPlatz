// src/features/clubs/api/club.service.ts
import { DataRepository } from '@/services/api/repository';
import { Club } from '@/types';

export const ClubService = {
  getClubs: async (): Promise<Club[]> => {
    return await DataRepository.getClubs();
  }
};
