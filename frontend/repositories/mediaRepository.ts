// src/repositories/mediaRepository.ts

export const mediaRepository = {
  getVideos: async (query: string) => {
    const response = await fetch(`/api/v1/media/videos?query=${encodeURIComponent(query)}`);
    const json = await response.json();
    return json.data;
  },
  getImages: async (query: string, count: number = 3) => {
    const response = await fetch(`/api/v1/media/images?query=${encodeURIComponent(query)}&count=${count}`);
    const json = await response.json();
    return json.data;
  }
};