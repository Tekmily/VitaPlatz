import { ContentType, ContentVisibility } from './enums';

export interface MessageAction {
  type: 'change-position' | 'match-invite' | 'challenge' | 'poll' | 'tactical-board';
  [key: string]: any;
}

export interface Message {
  id: string;
  chatId?: string;
  text: string;
  sender: string;
  receiverId?: string;
  timestamp: string;
  isRead: boolean;
  action?: any;
  type?: 'text' | 'voice' | 'system' | 'scout';
  audioFilter?: 'none' | 'stadium' | 'fans' | 'referee';
}

export interface ContentItem {
  id: string;
  authorId: string;
  clubId?: string;
  type: ContentType;
  visibility: ContentVisibility;
  content: string;
  media?: string;
  mediaType?: 'image' | 'video';
  thumbnailUrl?: string;
  hashtags: string[];
  likes: number;
  comments: number;
  shares: number;
  reposts: number;
  views: number;
  likedBy: string[];
  repostedBy: string[];
  timestamp: string;
  isRepost?: boolean;
  originalPostId?: string;
  originalAuthorId?: string;
  pollOptions?: { text: string; votes: number }[];
  eventDetails?: { date: string; location: string; attendees: number };
  storyShares?: { count: number; users: { id: string; name: string; avatar: string }[] };
  storySharedBy?: string[];
  saves?: number;
  fireCount?: number;
  isMVP?: boolean;
  isPinned?: boolean;
  isAd?: boolean;
  relevanceScore?: number;
}

export interface Comment {
  id: string;
  authorId: string;
  text: string;
  timestamp: string;
  likes: number;
  likedBy: string[];
  replies: Comment[];
  parentId?: string;
  isEdited?: boolean;
  editedAt?: string;
}

export type Post = ContentItem;
