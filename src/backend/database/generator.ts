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
  'https://player.vimeo.com/external/405333429.sd.mp4?s=4855aebceda6064132cd42a8b92b6a94f6e3cdae&profile_id=165&oauth2_token_id=57447761',
  'https://player.vimeo.com/external/403613619.sd.mp4?s=910ea0a2bb7cfd82136e053f3e1b3bfd8234ea72&profile_id=165&oauth2_token_id=57447761',
  'https://player.vimeo.com/external/397750849.sd.mp4?s=330c8ba4043fce01a6813fbde265d3eaab1ab399&profile_id=165&oauth2_token_id=57447761',
  'https://player.vimeo.com/external/434045526.sd.mp4?s=c27ee98b856e792e3a1f94c483a9fcab01c0cf05&profile_id=165&oauth2_token_id=57447761',
  'https://player.vimeo.com/external/467886981.sd.mp4?s=7240c0628dc12410a8d4d1253ded0404fa368aa4&profile_id=165&oauth2_token_id=57447761'
];

export const generateVirtualData = async () => {
  const users: User[] = [
    // Include predefined test users synchronized with virtualAuth.ts
    { id: 'SuperAdmin', name: 'Yusuf Tekmil', username: 'yusuftekmil', email: 'yusuftekmil.YT@gmail.com', role: 'superadmin', panelType: 'SuperAdminPanel', appRole: 'SuperAdmin', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=yusuf', branch: 'Football', rank: 'MASTER', xp: 50000, level: 'Elite', location: 'Istanbul', followers: [], following: [], bio: 'CEO & Founder of Vitaplatz', VtCoinBalance: 9999, followedClubs: [], clubMemberships: [], transactions: [], hasStory: true, savedPosts: [], membershipTier: 'Elit' },
    { id: 'Scout', name: 'Scout Pro', username: 'scout_pro', email: 'scout@vita.com', role: 'user', panelType: 'ExpertPanel', appRole: 'Scout', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=scout', branch: 'Football', rank: 'DIAMOND', xp: 20000, level: 'Professional', location: 'London', followers: [], following: [], bio: 'Identifying the next generations stars.', VtCoinBalance: 5000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Profesyonel' },
    { id: 'Coach', name: 'Coach Alex', username: 'coach_alex', email: 'coach@vita.com', role: 'user', panelType: 'ExpertPanel', appRole: 'Coach', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=coach', branch: 'Football', rank: 'MASTER', xp: 45000, level: 'Elite', location: 'Madrid', followers: [], following: [], bio: 'Tactical genius and player developer.', VtCoinBalance: 3000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Elit' },
    { id: 'Referee', name: 'Test Referee', username: 'referee_master', email: 'referee@vita.com', role: 'user', panelType: 'ExpertPanel', appRole: 'Referee', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=ref', branch: 'Football', rank: 'GOLD I', xp: 5000, level: 'Intermediate', location: 'Paris', followers: [], following: [], bio: 'Ensuring fair play on the pitch.', VtCoinBalance: 1500, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Profesyonel' },
    { id: 'Doctor', name: 'Dr. Health', username: 'dr_health', email: 'doctor@vita.com', role: 'user', panelType: 'ExpertPanel', appRole: 'Doctor', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=doctor', branch: 'Fitness', rank: 'MASTER', xp: 150000, level: 'Elite', location: 'Milan', followers: [], following: [], bio: 'Sports medicine and player well-being expert.', VtCoinBalance: 150000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Elit' },
    { id: 'ClubManager', name: 'Club Owner', username: 'club_owner', email: 'club@vita.com', role: 'owner', panelType: 'BusinessAdminPanel', appRole: 'ClubManager', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=owner', branch: 'Tennis', rank: 'PLATINUM I', xp: 10000, level: 'Advanced', location: 'Berlin', followers: [], following: [], bio: 'Growing the sports community.', VtCoinBalance: 10000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Profesyonel' },
    { id: 'FacilityManager', name: 'Facility Manager', username: 'facility_mgr', email: 'facility@vita.com', role: 'owner', panelType: 'BusinessAdminPanel', appRole: 'FacilityManager', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=facility', branch: 'Padel', rank: 'PLATINUM I', xp: 10000, level: 'Advanced', location: 'New York', followers: [], following: [], bio: 'Managing world-class sports facilities.', VtCoinBalance: 20000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Profesyonel' },
    { id: 'EventManager', name: 'Event Planner', username: 'event_pro', email: 'event@vita.com', role: 'owner', panelType: 'BusinessAdminPanel', appRole: 'EventManager', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=event', branch: 'Basketball', rank: 'GOLD I', xp: 8000, level: 'Advanced', location: 'Dubai', followers: [], following: [], bio: 'Creating unforgettable sporting events.', VtCoinBalance: 12000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Standart' },
    { id: 'Sponsor', name: 'Global Sponsor', username: 'sponsor_brand', email: 'sponsor@vita.com', role: 'sponsor', panelType: 'BusinessAdminPanel', appRole: 'Sponsor', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=brand', branch: 'Other', rank: 'MASTER', xp: 0, level: 'Professional', location: 'Global', followers: [], following: [], bio: 'Supporting athletes worldwide.', VtCoinBalance: 1000000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Elit' },
    { id: 'Commentator', name: 'Media Pro', username: 'spiker', email: 'media@vita.com', role: 'user', panelType: 'MediaPanel', appRole: 'Commentator', isVerified: true, avatar: 'https://i.pravatar.cc/150?u=spiker', branch: 'Football', rank: 'MASTER', xp: 90000, level: 'Elite', location: 'Istanbul', followers: [], following: [], bio: 'The voice of the game.', VtCoinBalance: 500, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Profesyonel' },
    { id: 'Athlete', name: 'Standard Athlete', username: 'standard_user', email: 'user@vita.com', role: 'user', panelType: 'UserPanel', appRole: 'Athlete', avatar: 'https://i.pravatar.cc/150?u=standard', branch: 'Running', rank: 'SILVER', xp: 1500, level: 'Beginner', location: 'Rome', followers: [], following: [], bio: 'Pushing limits every day.', VtCoinBalance: 150, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Standart' },
    { id: 'FreeUser', name: 'Ücretsiz Kullanıcı', username: 'free_user', email: 'free@test.com', role: 'user', panelType: 'UserPanel', appRole: 'Athlete', avatar: 'https://i.pravatar.cc/150?u=free', branch: 'Football', rank: 'BRONZE', xp: 500, level: 'Beginner', location: 'Istanbul', followers: [], following: [], bio: 'Vita dünyasına ücretsiz giriş.', VtCoinBalance: 0, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Standart' },
    { id: 'ProUser', name: 'Profesyonel Kullanıcı', username: 'pro_user', email: 'pro@test.com', role: 'user', panelType: 'UserPanel', appRole: 'Athlete', avatar: 'https://i.pravatar.cc/150?u=pro', branch: 'Basketball', rank: 'GOLD I', xp: 5000, level: 'Advanced', location: 'Ankara', followers: [], following: [], bio: 'Profesyonel sporcu deneyimi.', VtCoinBalance: 1000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Profesyonel' },
    { id: 'ElitUser', name: 'Elit Kullanıcı', username: 'elit_user', email: 'elit@test.com', role: 'user', panelType: 'UserPanel', appRole: 'Athlete', avatar: 'https://i.pravatar.cc/150?u=elit', branch: 'Tennis', rank: 'MASTER', xp: 25000, level: 'Elite', location: 'Izmir', followers: [], following: [], bio: 'Sınırları zorlayan elit sporcu.', VtCoinBalance: 5000, followedClubs: [], clubMemberships: [], transactions: [], savedPosts: [], membershipTier: 'Elit' },
  ];

  // Generate additional random users until we have 50 LIVE users and plenty of regular users
  for (let i = 0; i < 100; i++) {
    const membershipTier = ['Standart', 'Profesyonel', 'Elit'][getRandomInt(0, 2)] as any;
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
      savedPosts: [],
      membershipTier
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

  // Generate 100 Posts (Feed screen)
  const posts: Post[] = [];
  for (let i = 0; i < 100; i++) {
    const isVideo = i % 2 === 0;
    const isLongVideo = i % 5 === 0;
    posts.push({
      id: generateId('post', i),
      authorId: getRandom(users).id,
      clubId: Math.random() > 0.5 ? getRandom(clubs).id : undefined,
      type: isLongVideo ? 'longVideo' : (isVideo ? 'reel' : 'post'),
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

  // Generate 100 Reels specifically for Reels section
  const reels: any[] = [];
  for (let i = 0; i < 100; i++) {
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
