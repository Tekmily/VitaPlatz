// © Yusuf Tekmil - All Rights Reserved

export const mediaExternalApi = {
  getVideos: async (query: string) => {
    // Mocking the external API for now to allow integration
    return [
      { id: 'v1', url: 'https://player.vimeo.com/external/371433846.sd.mp4?s=2315143a5796a7d7671d60613ba58c67c519c5c9&profile_id=164&oauth2_token_id=57447761', thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=400&q=80' },
      { id: 'v2', url: 'https://player.vimeo.com/external/370331493.sd.mp4?s=7b23a58aa4ed99866236304533036fe2660a9f5d&profile_id=139&oauth2_token_id=57447761', thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80' }
    ];
  },
  getImages: async (query: string, count: number = 3) => {
    return Array.from({ length: count }).map((_, i) => ({
      id: `img-${i}`,
      url: `https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80`
    }));
  }
};
