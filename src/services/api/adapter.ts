// © Yusuf Tekmil - All Rights Reserved
import { Post, User, Court, Match, Club } from '../../types';

/**
 * ADAPTER LAYER
 * Purpose: Normalizes raw API responses into typed system entities.
 * If Java backend returns snake_case, this layer translates it to camelCase.
 */

export const ApiAdapter = {
  /**
   * Normalizes Post data.
   * Ensures that even if the backend changes field names, the frontend remains stable.
   */
  adaptPost: (raw: any): Post => ({
    id: raw.id || raw.post_id,
    authorId: raw.authorId || raw.author_id,
    type: raw.type || 'image',
    visibility: raw.visibility || 'public',
    content: raw.content || '',
    media: raw.media || raw.mediaUrl || raw.media_url,
    thumbnailUrl: raw.thumbnail,
    timestamp: raw.timestamp || new Date().toISOString(),
    hashtags: raw.hashtags || [],
    likes: raw.likes || 0,
    comments: raw.comments?.length || 0,
    shares: raw.shares || 0,
    reposts: raw.reposts || 0,
    views: raw.views || 0,
    likedBy: raw.likedBy || raw.liked_by || [],
    repostedBy: raw.repostedBy || raw.reposted_by || [],
    originalAuthorId: raw.originalAuthorId || raw.original_author_id,
    isAd: !!raw.isAd
  }),

  adaptUser: (raw: any): User => ({
    ...raw, // Spreading initially, but we can explicitly map sensitive fields
    id: raw.id,
    email: raw.email,
    username: raw.username || raw.user_name
  }),

  adaptCourt: (raw: any): Court => ({
    ...raw,
    id: raw.id,
    name: raw.name,
    distance: raw.distance || 0
  }),

  adaptMatch: (raw: any): Match => ({
    ...raw,
    id: raw.id
  }),

  adaptClub: (raw: any): Club => ({
    ...raw,
    id: raw.id
  }),

  adaptLicense: (raw: any): any => ({
    licenseId: raw.id,
    ownerName: raw.owner,
    appVersion: raw.version,
    buildTag: raw.build,
    legalRights: raw.rights,
    issuedDate: raw.issuedAt,
    licenseStatus: raw.status,
    leadDeveloper: raw.developer
  })
};
