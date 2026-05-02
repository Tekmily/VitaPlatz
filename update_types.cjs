const fs = require('fs');

const file = 'frontend/src/types.ts';
let content = fs.readFileSync(file, 'utf8');

const ALL_SPORT_BRANCHES = [
  'Football', 'Cricket', 'Basketball', 'Hockey', 'Tennis', 'Volleyball', 
  'Table Tennis', 'Badminton', 'Baseball', 'Rugby', 'Golf', 'American Football', 
  'Athletics', 'Swimming', 'Fitness', 'Cycling', 'Amateur Football', 'Padel', 
  'Club Tennis', 'Street Basketball', 'Beach Volleyball', 'Club Badminton', 
  'Club Table Tennis', 'Squash', 'Handball', 'Boxing', 'Judo', 'Taekwondo', 
  'Karate', 'Wrestling', 'Weightlifting', 'Rowing', 'Canoeing', 'Sailing', 
  'Triathlon', 'Archery', 'Shooting', 'Skateboarding', 'Climbing', 'Surfing', 
  'Figure Skating', 'Speed Skating', 'Curling', 'Snowboarding', 'Alpine Skiing', 
  'Cross-country Skiing', 'MMA', 'Running', 'Other'
];

const generatePosts = () => {
  return `export const DEMO_POSTS: Post[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = [${ALL_SPORT_BRANCHES.map(s => `'${s}'`).join(', ')}][i % 49];
  const isReel = i % 5 === 0;
  return {
    id: \`p\${i + 1}\`,
    userId: \`\${(i % 8) + 1}\`,
    type: isReel ? 'reel' : 'post',
    content: \`Amazing \${sport} action! 🏆 #sports #\${sport.replace(/\\s+/g, '').toLowerCase()}\`,
    media: isReel ? 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' : 'https://images.unsplash.com/photo-1518605368461-1e1252220a4c?auto=format&fit=crop&w=800&q=80',
    likes: 10 + (i * 7) % 500,
    comments: i % 50,
    gifts: i % 20,
    reposts: i % 30,
    views: 100 + (i * 13) % 10000,
    timestamp: \`\${(i % 24) + 1}h ago\`,
    repostedBy: i % 3 === 0 ? ['1', '2'] : []
  };
});`;
};

const generateMatches = () => {
  return `export const DEMO_MATCHS: Match[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = [${ALL_SPORT_BRANCHES.map(s => `'${s}'`).join(', ')}][i % 49];
  const status = i % 3 === 0 ? 'live' : (i % 2 === 0 ? 'upcoming' : 'finished');
  return {
    id: \`m\${i + 1}\`,
    sport: sport as any,
    teamA: { name: \`\${sport} Team A\`, logo: '🛡️', score: i % 5 },
    teamB: { name: \`\${sport} Team B\`, logo: '⚔️', score: (i + 2) % 5 },
    status: status as any,
    minute: status === 'live' ? (i * 7) % 90 : undefined,
    timestamp: status === 'live' ? 'Now' : (status === 'upcoming' ? 'Tomorrow' : 'Yesterday'),
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    channel: i % 4 === 0 ? 'beIN Sports' : undefined
  };
});`;
};

const generateCourts = () => {
  return `export const DEMO_COURTS: Court[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = [${ALL_SPORT_BRANCHES.map(s => `'${s}'`).join(', ')}][i % 49];
  return {
    id: \`c\${i + 1}\`,
    name: \`\${sport} Arena \${i + 1}\`,
    location: ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa'][i % 5],
    lat: 41.0082 + (i * 0.01),
    lng: 28.9784 + (i * 0.01),
    price: 50 + (i % 10) * 10,
    currency: 'VtC',
    rating: 4 + (i % 10) / 10,
    image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    occupancy: (i * 5) % 100,
    sport: sport as any,
    description: \`Premium \${sport} facility.\`,
    maxPlayers: 10 + (i % 10),
    slotDuration: 45,
    pricePerPosition: 10 + (i % 5),
    positions: { 'P1': { available: true }, 'P2': { available: i % 2 === 0 } }
  };
});`;
};

const generateTeams = () => {
  return `export const DEMO_TEAMS: Team[] = Array.from({ length: 100 }).map((_, i) => {
  const sport = [${ALL_SPORT_BRANCHES.map(s => `'${s}'`).join(', ')}][i % 49];
  return {
    id: \`t\${i + 1}\`,
    name: \`\${sport} Club \${i + 1}\`,
    logo: '🛡️',
    members: 10 + (i % 15),
    wins: i % 30,
    points: i * 10,
    xp: i * 100,
    branch: sport as any,
    bio: \`Official \${sport} team.\`,
    isVerified: i % 10 === 0,
    chemistryScore: 50 + (i % 50)
  };
});`;
};

// Replace DEMO_POSTS
content = content.replace(/export const DEMO_POSTS: Post\[\] = \[[\s\S]*?\];/m, generatePosts());

// Replace DEMO_MATCHS
content = content.replace(/export const DEMO_MATCHS: Match\[\] = \[[\s\S]*?\];/m, generateMatches());

// Replace DEMO_COURTS
content = content.replace(/export const DEMO_COURTS: Court\[\] = \[[\s\S]*?\];/m, generateCourts());

// Replace DEMO_TEAMS
content = content.replace(/export const DEMO_TEAMS: Team\[\] = \[[\s\S]*?\];/m, generateTeams());

fs.writeFileSync(file, content);
console.log('Done replacing types.ts');
