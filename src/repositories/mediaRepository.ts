// src/repositories/mediaRepository.ts
import { mediaExternalApi } from '@/backend/externalApis/mediaExternalApi';

export const mediaRepository = {
  getVideos: async (query: string) => await mediaExternalApi.getVideos(query),
  getImages: async (query: string, count: number = 3) => await mediaExternalApi.getImages(query, count)
};
