// © Yusuf Tekmil - All Rights Reserved
import { Post, User, Court, Match, Club } from '../../types';

/**
 * ADAPTER LAYER
 * Purpose: Normalizes raw API responses into typed system entities.
 * If Java backend returns snake_case, this layer translates it to camelCase.
 */

export const ApiAdapter = {
  /**
   * Helper to normalize snake_case keys to camelCase
   */
  toCamelCase: (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj.map(v => ApiAdapter.toCamelCase(v));
    } else if (obj !== null && obj.constructor === Object) {
      return Object.keys(obj).reduce(
        (result, key) => ({
          ...result,
          [key.replace(/([-_][a-z])/g, group =>
            group.toUpperCase().replace('-', '').replace('_', '')
          )]: ApiAdapter.toCamelCase(obj[key])
        }),
        {}
      );
    }
    return obj;
  },

  /**
   * Normalizes Post data.
   */
  adaptPost: (raw: any): Post => {
    const normalized = ApiAdapter.toCamelCase(raw);
    return {
      id: normalized.id,
      authorId: normalized.authorId || normalized.userId,
      type: normalized.type || 'image',
      visibility: normalized.visibility || 'public',
      content: normalized.content || '',
      media: normalized.media || normalized.mediaUrl,
      thumbnailUrl: normalized.thumbnailUrl || normalized.thumbnail,
      timestamp: normalized.timestamp || normalized.createdAt || new Date().toISOString(),
      hashtags: normalized.hashtags || [],
      likes: normalized.likes || 0,
      comments: normalized.comments?.length || normalized.comments || 0,
      shares: normalized.shares || 0,
      reposts: normalized.reposts || normalized.shares || 0,
      views: normalized.views || 0,
      likedBy: normalized.likedBy || [],
      repostedBy: normalized.repostedBy || [],
      storySharedBy: normalized.storySharedBy || [],
      storyShares: typeof normalized.storyShares === 'object' ? normalized.storyShares : { count: normalized.storyShares || 0, users: [] },
      saves: normalized.saves || 0,
      originalAuthorId: normalized.originalAuthorId,
      isAd: !!normalized.isAd
    };
  },

  adaptUser: (raw: any): User => {
    const normalized = ApiAdapter.toCamelCase(raw);
    
    // Map teammate preferences to lookingForMates array for frontend compatibility
    let lookingForMates: any[] = [];
    if (normalized.teammatePreferences && Array.isArray(normalized.teammatePreferences)) {
      lookingForMates = normalized.teammatePreferences.map((pref: any) => ({
        branch: pref.branchId || pref.sport,
        isEnabled: pref.searchingForTeammates !== false
      }));
    } else if (normalized.preferredSport) {
        // Fallback for simple single-sport preference
        lookingForMates = [{
           branch: normalized.preferredSport,
           isEnabled: normalized.searchingForTeammates !== false 
        }];
    }

    return {
      ...normalized,
      id: normalized.id,
      email: normalized.email,
      username: normalized.username || normalized.name || 'Anonymous',
      profileImage: normalized.profileImage || normalized.avatarUrl,
      VtCoinBalance: normalized.vtcoinBalance || 0,
      lookingForMates: lookingForMates,
      privacySettings: {
        profileVisibility: normalized.isPrivate ? 'private' : 'public',
        showStats: true,
        showReviews: true,
        showFollowers: true,
        showAwards: true,
        showMedia: true,
        showHealth: true,
        showMatches: true,
      }
    };
  },

  adaptCourt: (raw: any): Court => {
    const normalized = ApiAdapter.toCamelCase(raw);
    let positions = normalized.positions;
    if (typeof positions === 'string') {
      try {
        positions = JSON.parse(positions);
      } catch (e) {
        positions = {};
      }
    }
    return {
      ...normalized,
      id: normalized.id,
      name: normalized.name,
      distance: normalized.distance || 0,
      price: normalized.price || 0,
      rating: normalized.rating || 5.0,
      positions: positions || {}
    };
  },

  adaptMatch: (raw: any): Match => {
    const normalized = ApiAdapter.toCamelCase(raw);
    return {
      ...normalized,
      id: normalized.id,
      sport: normalized.sport || 'Tennis',
      level: normalized.level || 'Intermediate',
      maxPlayers: normalized.maxPlayers || 4,
      currentPlayers: normalized.currentPlayers || 1
    };
  },

  adaptClub: (raw: any): any => {
    const normalized = ApiAdapter.toCamelCase(raw);
    return {
      ...normalized,
      id: normalized.id,
      name: normalized.name,
      userType: 'club', // Inject userType so UserProfile handles it correctly
      memberCount: normalized.memberCount || 0
    };
  },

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
