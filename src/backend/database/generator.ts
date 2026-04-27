import { User, Post, Club, Court, Match, Tournament } from '@/types';

// Arrays for randomization
const SPORTS = ['Football', 'Basketball', 'Tennis', 'Volleyball', 'Swimming', 'Boxing', 'MMA', 'Running', 'Cycling', 'Fitness'];
const CITIES = ['Istanbul', 'Berlin', 'London', 'New York', 'Paris', 'Madrid', 'Rome', 'Tokyo', 'Sydney', 'Dubai'];
const NAMES = ['Alex', 'Sarah', 'Mike', 'Elena', 'Yusuf', 'Ali', 'Ayşe', 'Can', 'Zeynep', 'Emre', 'David', 'John', 'Emma', 'Oliver', 'Charlotte'];
const SURNAMES = ['Smith', 'Johnson', 'Brown', 'Tekmil', 'Yılmaz', 'Kaya', 'Demir', 'Walker', 'Hall', 'Allen'];

const getRandom = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const generateId = (prefix: string, i: number) => `${prefix}_${Date.now()}_${i}`;

// Random Image sources
const IMAGE_URLS = [
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1526566762798-8fac9c07aa7c?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=400&q=80',
];

const VIDEO_URLS = [
  'https://player.vimeo.com/external/371433846.sd.mp4?s=2315143a5796a7d7671d60613ba58c67c519c5c9&profile_id=164&oauth2_token_id=57447761',
  'https://player.vimeo.com/external/370331493.sd.mp4?s=7b23a58aa4ed99866236304533036fe2660a9f5d&profile_id=139&oauth2_token_id=57447761',
  'https://player.vimeo.com/external/368841445.sd.mp4?s=1ef99cbfa75c6d3dbbc087f98fb76e4ed728956e&profile_id=164&oauth2_token_id=57447761',
];

export const generateVirtualData = async () => {
  const users: User[] = [
    // Include predefined test users from VIRTUAL_DB
    { id: '1', name: 'Yusuf Tekmil', username: 'yusuftekmil', email: 'yusuftekmil@vitaplatz.com', role: 'superadmin', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=yusuf', branch: 'Football', rank: 'MASTER', xp: 50000, level: 'Elite', location: 'Istanbul', followers: [], following: [], bio: '', VtCoinBalance: 9999, followedClubs: [], clubMemberships: [], transactions: [], hasStory: true, savedPosts: [] },
    { id: '2', name: 'Admin User', username: 'admin', email: 'admin@vitaplatz.com', role: 'admin', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=admin', branch: 'Basketball', rank: 'DIAMOND', xp: 20000, level: 'Professional', location: 'London', followers: [], following: [], bio: '', VtCoinBalance: 5000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
    { id: '3', name: 'Club Manager', username: 'club_owner', email: 'owner@vitaplatz.com', role: 'owner', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=owner', branch: 'Tennis', rank: 'PLATINUM I', xp: 10000, level: 'Advanced', location: 'Berlin', followers: [], following: [], bio: '', VtCoinBalance: 10000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
    { id: '4', name: 'Facility Manager', username: 'facility_mgr', email: 'facility@vitaplatz.com', role: 'owner', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=facility', branch: 'Golf', rank: 'PLATINUM I', xp: 10000, level: 'Advanced', location: 'New York', followers: [], following: [], bio: '', VtCoinBalance: 20000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
    { id: '5', name: 'Event Coordinator', username: 'event_mgr', email: 'event@vitaplatz.com', role: 'owner', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=event', branch: 'Athletics', rank: 'GOLD I', xp: 5000, level: 'Intermediate', location: 'Paris', followers: [], following: [], bio: '', VtCoinBalance: 15000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
    { id: '6', name: 'Sponsor Entity', username: 'sponsor_org', email: 'sponsor@vitaplatz.com', role: 'owner', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=sponsor', branch: 'MMA', rank: 'MASTER', xp: 90000, level: 'Elite', location: 'Dubai', followers: [], following: [], bio: '', VtCoinBalance: 999999, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
    { id: '7', name: 'Standart Kullanıcı', username: 'standard_user', email: 'user@vitaplatz.com', role: 'user', avatar: 'https://i.pravatar.cc/150?u=standard', branch: 'Running', rank: 'SILVER', xp: 1500, level: 'Beginner', location: 'Rome', followers: [], following: [], bio: '', VtCoinBalance: 150, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
    { id: '8', name: 'Test Super', username: 'test_super', email: 'superadmin@test.com', role: 'superadmin', avatar: 'https://i.pravatar.cc/150?u=super_test', branch: 'Boxing', rank: 'MASTER', xp: 150000, level: 'Elite', location: 'Rome', followers: [], following: [], bio: '', VtCoinBalance: 150000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [] },
  ];

  // Generate additional random users until we have 50 LIVE users and plenty of regular users
  for (let i = 0; i < 100; i++) {
    users.push({
      id: generateId('u', i),
      name: `${getRandom(NAMES)} ${getRandom(SURNAMES)}`,
      username: `user_${getRandomInt(1000, 9999)}_${i}`,
      email: `random${i}@test.com`,
      role: 'user',
      isVerified: Math.random() > 0.8,
      avatar: `https://i.pravatar.cc/150?u=${generateId('a', i)}`,
      branch: getRandom(SPORTS) as any,
      rank: ['BRONZE', 'SILVER', 'GOLD I', 'PLATINUM I', 'DIAMOND'][getRandomInt(0, 4)] as any,
      xp: getRandomInt(100, 10000),
      level: ['Beginner', 'Intermediate', 'Advanced', 'Professional'][getRandomInt(0, 3)] as any,
      location: getRandom(CITIES),
      followers: [],
      following: [],
      bio: 'Just another sports lover.',
      hasStory: Math.random() > 0.5,
      isLive: i < 50, // Create exactly 50 Live Users
      VtCoinBalance: getRandomInt(0, 5000),
      followedClubs: [],
      clubMemberships: [],
      transactions: [],
      savedPosts: []
    });
  }

  // Generate 50 Posts
  const posts: Post[] = [];
  for (let i = 0; i < 50; i++) {
    const isVideo = i % 2 === 0;
    posts.push({
      id: generateId('post', i),
      authorId: getRandom(users).id,
      type: isVideo ? 'reel' : 'post',
      visibility: 'public',
      content: `Training session today! Feeling great! #${getRandom(SPORTS).toLowerCase()} #sports #training`,
      media: isVideo ? getRandom(VIDEO_URLS) : getRandom(IMAGE_URLS),
      mediaType: isVideo ? 'video' : 'image',
      thumbnailUrl: isVideo ? getRandom(IMAGE_URLS) : undefined,
      hashtags: ['sports', 'training'],
      likes: getRandomInt(10, 5000),
      comments: getRandomInt(0, 200),
      shares: getRandomInt(0, 50),
      reposts: getRandomInt(0, 20),
      views: getRandomInt(500, 50000),
      likedBy: [],
      repostedBy: [],
      timestamp: new Date(Date.now() - getRandomInt(1000, 100000000)).toISOString()
    });
  }

  // Generate 50 Reels specifically
  const reels: any[] = [];
  for (let i = 0; i < 50; i++) {
    reels.push({
      id: generateId('reel', i),
      title: `${getRandom(SPORTS)} goals and skills compilation`,
      videoUrl: getRandom(VIDEO_URLS),
      thumbnail: getRandom(IMAGE_URLS),
      provider: 'pixabay',
      author: 'Vita Sports Network',
      views: `${getRandomInt(10, 999)}K`,
      likes: `${getRandomInt(1, 99)}K`
    });
  }

  // Generate 50 Clubs
  const clubs: Club[] = [];
  for (let i = 0; i < 50; i++) {
    clubs.push({
      id: generateId('club', i),
      name: `${getRandom(CITIES)} ${getRandom(SPORTS)} Club`,
      logo: '🛡️',
      members: getRandomInt(10, 500),
      wins: getRandomInt(0, 100),
      points: getRandomInt(0, 1000),
      xp: getRandomInt(0, 10000),
      branch: getRandom(SPORTS) as any,
      bio: 'Official sports club focused on making champions.',
      isVerified: Math.random() > 0.8,
      chemistryScore: getRandomInt(50, 99)
    });
  }

  // Generate 50 Courts/Facilities
  const courts: Court[] = [];
  for (let i = 0; i < 50; i++) {
    courts.push({
      id: generateId('court', i),
      name: `${getRandom(CITIES)} Grand Sports Arena`,
      location: `${getRandom(CITIES)}, Central Park`,
      lat: 41.0 + (Math.random() - 0.5),
      lng: 29.0 + (Math.random() - 0.5),
      price: getRandomInt(100, 1000),
      currency: '₺',
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)), // 3.0 to 5.0
      image: getRandom(IMAGE_URLS),
      occupancy: getRandomInt(0, 100),
      sport: getRandom(SPORTS) as any,
      description: 'Professional surface with top-tier amenities.',
      maxPlayers: getRandomInt(4, 24),
      positions: {}
    });
  }

  // Generate 50 Matches
  const matches: Match[] = [];
  for (let i = 0; i < 50; i++) {
    const statuses = ['live', 'upcoming', 'finished'];
    const status = statuses[getRandomInt(0, 2)] as 'live' | 'upcoming' | 'finished';
    matches.push({
      id: generateId('match', i),
      sport: getRandom(SPORTS) as any,
      teamA: { name: `${getRandom(CITIES)} FC`, logo: '🛡️', score: status === 'upcoming' ? 0 : getRandomInt(0, 5) },
      teamB: { name: `${getRandom(CITIES)} United`, logo: '🏆', score: status === 'upcoming' ? 0 : getRandomInt(0, 5) },
      status: status,
      minute: status === 'live' ? getRandomInt(1, 90) : undefined,
      timestamp: new Date(Date.now() + (status === 'upcoming' ? 1 : -1) * getRandomInt(1000, 10000000)).toISOString()
    });
  }

  // Generate 50 Tournaments
  const tournaments: Tournament[] = [];
  for (let i = 0; i < 50; i++) {
    const statuses = ['ongoing', 'upcoming', 'finished'];
    tournaments.push({
      id: generateId('tournament', i),
      name: `${getRandom(CITIES)} ${getRandom(SPORTS)} Cup`,
      sport: getRandom(SPORTS) as any,
      status: statuses[getRandomInt(0, 2)] as 'upcoming' | 'ongoing' | 'finished',
      image: getRandom(IMAGE_URLS),
      teams: [],
      matches: []
    });
  }

  return { users, posts, reels, clubs, courts, matches, tournaments };
};
