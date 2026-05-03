// src/features/matches/api/match.service.ts
import { DataRepository } from '@/services/api/repository';
import { Match } from '@/types';

export const MatchService = {
  getMatches: async (): Promise<Match[]> => {
    return await DataRepository.getMatches();
  }
};
