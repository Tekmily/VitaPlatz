import { Post } from '@/types';
import axios from 'axios';
import { ApiAdapter } from '@/services/api/adapter';

/**
 * FeedService: Handles data fetching for the feed feature.
 */
export const FeedService = {
  getFeed: async (): Promise<Post[]> => {
    try {
      const response = await axios.get('/api/v1/posts/feed?size=50');
      if (response.data && response.data.content) {
        return response.data.content.map((p: any) => ApiAdapter.adaptPost(p));
      }
      return [];
    } catch (err) {
      console.error("Feed API Error:", err);
      return [];
    }
  },

  likePost: async (postId: string, userId: string): Promise<boolean> => {
      try {
        const response = await axios.post(`/api/v1/posts/${postId}/like`, { userId });
        return !!response.data;
      } catch (err) {
        console.error("Like Error:", err);
        return false;
      }
  }
};
