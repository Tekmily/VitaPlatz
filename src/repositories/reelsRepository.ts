// src/repositories/reelsRepository.ts
import { DataRepository } from '@/services/api/repository';

export const reelsRepository = {
  getReels: async (userId: string) => {
    // Realleri feed'den filtrele (veya varsa direkt reels endpoint'i kullan, şimdilik feed)
    const feed = await DataRepository.getFeed(userId);
    return feed.filter(item => item.type === 'reel');
  }
};
