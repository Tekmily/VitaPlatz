// © Yusuf Tekmil - All Rights Reserved
import { ContentItem } from '@/types';

/**
 * ANTI-CLONE NOTE:
 * Core ranking and distribution logic have been moved to the backend.
 * This class now serves as a light gateway.
 */
export class FeedDistributor {
  static distribute(post: ContentItem, allPosts: ContentItem[]): ContentItem[] {
    // Basic local state update - actual distribution is handled by backend on next fetch
    return [post, ...allPosts];
  }
  
  static getFeedForUser(userId: string, posts: ContentItem[], followedUserIds: string[], followedClubIds: string[]): ContentItem[] {
    // Frontend no longer calculates scores. 
    // It maintains the order provided by the AUTHORITATIVE BACKEND.
    return posts;
  }
}

export class ExploreIndexer {
  static getRankedExplore(posts: ContentItem[], contextTags: string[]): ContentItem[] {
    // Ranking is now server-side.
    return posts;
  }
}

export const processContent = (content: Partial<ContentItem>): ContentItem => {
  // Moderate and normalize locally before sending to server
  const cleanContent = content.content || '';
  const hashtags = cleanContent.match(/#[\p{L}0-9_]+/gu)?.map(t => t.substring(1)) || [];
  
  let type = content.type;
  let mediaType = content.mediaType;
  if (!type) {
    if (mediaType === 'video') type = 'reel';
    else if (mediaType === 'image') type = 'photo';
    else type = 'text';
  }

  return {
    ...content,
    id: content.id || `content-${Date.now()}`,
    authorId: content.authorId || '1',
    type: type as any,
    visibility: content.visibility || 'public',
    content: cleanContent,
    hashtags,
    mediaType,
    likes: content.likes || 0,
    comments: content.comments || 0,
    shares: content.shares || 0,
    views: content.views || 0,
    reposts: content.reposts || 0,
    likedBy: content.likedBy || [],
    repostedBy: content.repostedBy || [],
    timestamp: content.timestamp || new Date().toISOString()
  } as ContentItem;
};
