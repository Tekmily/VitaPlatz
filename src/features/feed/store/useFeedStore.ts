import { create } from 'zustand';

import { Post } from '@/types';
import { FeedService } from '../api/feed.service';

interface FeedState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setPosts: (posts: Post[]) => void;
  fetchFeed: () => Promise<void>;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  addPost: (post: Post) => void;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  posts: [],
  loading: false,
  error: null,
  
  setPosts: (posts) => set({ posts }),
  
  fetchFeed: async () => {
    set({ loading: true, error: null });
    try {
      const posts = await FeedService.getFeed();
      set({ posts, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  updatePost: (postId, updates) => {
    const { posts } = get() || { posts: [] };
    set({
      posts: posts.map(post => 
        post.id === postId ? { ...post, ...updates } : post
      )
    });
  },

  addPost: (post) => {
    const { posts } = get() || { posts: [] };
    set({ posts: [post, ...posts] });
  }
}));
