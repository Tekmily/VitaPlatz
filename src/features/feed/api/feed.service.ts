import { Post } from '@/types';
import { POSTS } from '@/constants/appData';

/**
 * FeedService: Handles data fetching for the feed feature.
 * Currently uses simulated delay and demographic data.
 */
export const FeedService = {
  getFeed: async (): Promise<Post[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In a real app, this would be: 
    // const response = await fetch('/api/feed');
    // return response.json();
    
    return [...POSTS];
  },

  likePost: async (postId: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return true;
  }
};
