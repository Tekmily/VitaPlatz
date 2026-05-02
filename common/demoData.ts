import { User, Post, Club, Match, Court, Tournament, Notification } from '../frontend/types';

export const DEMO_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Yusuf Tekmil',
    username: 'yusuftekmil',
    email: 'yusuf@example.com',
    role: 'superadmin',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde',
    bio: 'Padbol & Football Enthusiast',
    level: 15,
    points: 2500,
    followersCount: 1200,
    followingCount: 450,
    isPro: true,
    joinedAt: new Date().toISOString()
  }
];

export const DEMO_POSTS: Post[] = [
  {
    id: 'post-1',
    userId: 'user-1',
    content: 'Harika bir Padbol maçıydı! 🎾🔥',
    mediaUrl: 'https://images.unsplash.com/photo-1599474924187-334a4ae593c0',
    mediaType: 'image',
    likesCount: 24,
    commentsCount: 5,
    createdAt: new Date().toISOString()
  }
];

export const DEMO_CLUBS: Club[] = [
  {
    id: 'club-1',
    name: 'Vita Padbol Club',
    description: 'Şehrin en iyi Padbol kulübü.',
    ownerId: 'user-1',
    address: 'İstanbul, Beşiktaş',
    logo: 'https://images.unsplash.com/photo-1526676037777-05a232554f77',
    followersCount: 5000,
    rating: 4.8
  }
];

export const DEMO_COURTS: Court[] = [
  {
    id: 'court-1',
    clubId: 'club-1',
    name: 'Merkez Saha',
    type: 'Padbol',
    pricePerHour: 450,
    image: 'https://images.unsplash.com/photo-1599474924187-334a4ae593c0',
    rating: 4.9
  }
];

export const DEMO_MATCHES: Match[] = [];
export const DEMO_TOURNAMENTS: Tournament[] = [];
export const DEMO_NOTIFICATIONS: Notification[] = [];
