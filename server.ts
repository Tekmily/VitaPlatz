// SQL Backend for Node.js Preview Environment
// Uses better-sqlite3 to provide a persistent SQL experience.
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import cors from "cors";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import http from "http";
import { Server as SocketIOServer } from "socket.io";
import Stripe from 'stripe';
import Database from 'better-sqlite3';

// Initialize Database
const db = new Database('vitaplatz.db');
if (!db) {
  console.error("Critical: Could not initialize database!");
  process.exit(1);
}

// Merkezi Hata İşleyici
const handleError = (e: any, res: express.Response) => {
  console.error("💥 Sunucu Hatası:", e);
  res.status(500).json({ error: "Sistemsel bir hata ile karşılaştık, lütfen tekrar deneyin." });
};

// Initialize PostgreSQL Pool - Disabled
// const pool = null;
// 
// // PostgreSQL tables setup removed

// Create Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    phoneNumber TEXT UNIQUE,
    password TEXT,
    avatar TEXT,
    role TEXT,
    membershipTier TEXT,
    paymentStatus TEXT,
    paymentDataRef TEXT,
    bio TEXT,
    location TEXT,
    coverPhoto TEXT,
    VtCoinBalance INTEGER DEFAULT 0,
    xp INTEGER DEFAULT 0,
    branch TEXT,
    level TEXT,
    rank TEXT,
    streak INTEGER DEFAULT 0,
    isVerified INTEGER DEFAULT 0,
    hasStory INTEGER DEFAULT 0,
    isLive INTEGER DEFAULT 0,
    sportRole TEXT,
    preferredSport TEXT,
    accountRole TEXT,
    extraDetails TEXT,
    trustScore TEXT,
    lookingForMates TEXT,
    mateGroups TEXT,
    healthData TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    authorId TEXT,
    content TEXT,
    media TEXT,
    mediaType TEXT,
    type TEXT DEFAULT 'post',
    visibility TEXT DEFAULT 'public',
    likes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    views INTEGER DEFAULT 0,
    story_shares INTEGER DEFAULT 0,
    saves INTEGER DEFAULT 0,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(authorId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS story_shared_posts (
    userId TEXT,
    postId TEXT,
    PRIMARY KEY(userId, postId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(postId) REFERENCES posts(id)
  );

  CREATE TABLE IF NOT EXISTS saved_posts (
    userId TEXT,
    postId TEXT,
    PRIMARY KEY(userId, postId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(postId) REFERENCES posts(id)
  );

  CREATE TABLE IF NOT EXISTS reposted_posts (
    userId TEXT,
    postId TEXT,
    PRIMARY KEY(userId, postId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(postId) REFERENCES posts(id)
  );

  CREATE TABLE IF NOT EXISTS liked_posts (
    userId TEXT,
    postId TEXT,
    PRIMARY KEY(userId, postId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(postId) REFERENCES posts(id)
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    userId TEXT,
    type TEXT,
    message TEXT,
    data TEXT,
    isRead INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS chats (
    id TEXT PRIMARY KEY,
    users TEXT, -- JSON array
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    archived INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    chatId TEXT,
    senderId TEXT,
    text TEXT,
    isRead INTEGER DEFAULT 0,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(chatId) REFERENCES chats(id),
    FOREIGN KEY(senderId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    userId TEXT,
    courtId TEXT,
    bookingData TEXT, -- JSON representation
    status TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS clubs (
    id TEXT PRIMARY KEY,
    name TEXT,
    branch TEXT,
    logo TEXT,
    members INTEGER,
    wins INTEGER,
    points INTEGER,
    xp INTEGER,
    bio TEXT,
    isVerified INTEGER,
    chemistryScore INTEGER
  );

  CREATE TABLE IF NOT EXISTS courts (
    id TEXT PRIMARY KEY,
    name TEXT,
    location TEXT,
    lat REAL,
    lng REAL,
    price REAL,
    currency TEXT,
    rating REAL,
    image TEXT,
    occupancy INTEGER,
    sport TEXT,
    description TEXT,
    maxPlayers INTEGER,
    positions TEXT -- Store JSON object
  );

  CREATE TABLE IF NOT EXISTS matches (
    id TEXT PRIMARY KEY,
    sport TEXT,
    teamA_name TEXT,
    teamA_logo TEXT,
    teamA_score INTEGER,
    teamB_name TEXT,
    teamB_logo TEXT,
    teamB_score INTEGER,
    status TEXT,
    minute INTEGER,
    timestamp DATETIME,
    city TEXT,
    latitude REAL,
    longitude REAL
  );

  CREATE TABLE IF NOT EXISTS tournaments (
    id TEXT PRIMARY KEY,
    name TEXT,
    sport TEXT,
    status TEXT,
    image TEXT,
    teams TEXT, -- JSON
    matches TEXT -- JSON
  );

  CREATE TABLE IF NOT EXISTS post_comments (
    id TEXT PRIMARY KEY,
    post_id TEXT,
    user_id TEXT,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(post_id) REFERENCES posts(id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS lessons (
    id TEXT PRIMARY KEY,
    trainer_id TEXT,
    student_id TEXT,
    court_id TEXT,
    start_time DATETIME,
    end_time DATETIME,
    status TEXT,
    price REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(trainer_id) REFERENCES trainers(id),
    FOREIGN KEY(student_id) REFERENCES users(id),
    FOREIGN KEY(court_id) REFERENCES courts(id)
  );

  CREATE TABLE IF NOT EXISTS trainers (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    experience_years INTEGER,
    hourly_rate REAL,
    specialties TEXT,
    rating REAL DEFAULT 0.0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    amount REAL,
    description TEXT,
    type TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS follows (
    followerId TEXT,
    followingId TEXT,
    PRIMARY KEY(followerId, followingId),
    FOREIGN KEY(followerId) REFERENCES users(id),
    FOREIGN KEY(followingId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS follow_clubs (
    userId TEXT,
    clubId TEXT,
    PRIMARY KEY(userId, clubId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(clubId) REFERENCES clubs(id)
  );

  CREATE TABLE IF NOT EXISTS follow_tournaments (
    userId TEXT,
    tournamentId TEXT,
    PRIMARY KEY(userId, tournamentId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(tournamentId) REFERENCES tournaments(id)
  );

  CREATE TABLE IF NOT EXISTS follow_courts (
    userId TEXT,
    courtId TEXT,
    PRIMARY KEY(userId, courtId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(courtId) REFERENCES courts(id)
  );

  CREATE TABLE IF NOT EXISTS follow_requests (
    id TEXT PRIMARY KEY,
    requesterId TEXT,
    targetId TEXT,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(requesterId) REFERENCES users(id),
    FOREIGN KEY(targetId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS match_comments (
    id TEXT PRIMARY KEY,
    matchId TEXT NOT NULL,
    userId TEXT NOT NULL,
    content TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(matchId) REFERENCES matches(id),
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS club_members (
    userId TEXT,
    clubId TEXT,
    status TEXT DEFAULT 'pending', -- 'pending', 'active', 'rejected'
    PRIMARY KEY(userId, clubId),
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(clubId) REFERENCES clubs(id)
  );

  CREATE TABLE IF NOT EXISTS user_fan_teams (
    userId TEXT,
    teamId TEXT,
    PRIMARY KEY(userId, teamId),
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS club_messages (
    id TEXT PRIMARY KEY,
    club_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    text TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tournament_matches (
    id TEXT PRIMARY KEY,
    tournament_id TEXT NOT NULL,
    team1 TEXT NOT NULL,
    team2 TEXT NOT NULL,
    match_time DATETIME,
    court_id TEXT,
    status TEXT DEFAULT 'scheduled'
  );
`);

// Migration for existing databases
const tables = {
  users: ['branch', 'level', 'rank', 'streak', 'isVerified', 'hasStory', 'isLive', 'sportRole', 'preferredSport', 'accountRole', 'extraDetails', 'trustScore', 'lookingForMates', 'mateGroups', 'healthData'],
  posts: ['type', 'visibility', 'views', 'story_shares', 'saves'],
  matches: ['city', 'latitude', 'longitude'],
  courts: ['positions', 'maxPlayers', 'isFullyBookedToday']
};

for (const [table, columns] of Object.entries(tables)) {
  const info = db.prepare(`PRAGMA table_info(${table})`).all() as any[];
  const existingColumns = info.map(c => c.name);
  for (const column of columns) {
    if (!existingColumns.includes(column)) {
      try {
        db.prepare(`ALTER TABLE ${table} ADD COLUMN ${column} ${column === 'streak' || column.startsWith('is') || column === 'views' ? 'INTEGER DEFAULT 0' : 'TEXT'}`).run();
        console.log(`Added column ${column} to table ${table}`);
      } catch (e) {
        console.error(`Error adding column ${column} to table ${table}:`, e);
      }
    }
  }
}

import { USERS, POSTS, CLUBS, COURTS, MATCHS, TOURNAMENTS } from "./src/constants/appData";

// Pre-populate if empty
// 1. Users
const userCount = (db.prepare('SELECT count(*) as count FROM users').get() as { count: number }).count;
if (userCount === 0) {
  console.log('Seeding users...');
  const insertUser = db.prepare(`
    INSERT INTO users (id, name, username, email, phoneNumber, password, avatar, role, membershipTier, VtCoinBalance, xp, branch, level, rank, streak, isVerified, hasStory, isLive, sportRole, extraDetails, trustScore, lookingForMates, mateGroups)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  USERS.forEach((u: any) => {
    try {
      insertUser.run(
        u.id, u.name, u.username, u.email, u.phoneNumber || '', u.password || 'password123', u.avatar, 
        u.role, u.membershipTier, u.VtCoinBalance || 0, u.xp || 0, u.branch || '', u.level || '', u.rank || '', u.streak || 0,
        u.isVerified ? 1 : 0, u.hasStory ? 1 : 0, u.isLive ? 1 : 0, u.sportRole || '',
        JSON.stringify(u.extraDetails || {}), JSON.stringify(u.trustScore || {}),
        JSON.stringify(u.lookingForMates || []), JSON.stringify(u.mateGroups || [])
      );
    } catch (e) {
      console.error("Error seeding user:", u.username, e);
    }
  });
}

// 2. Posts
const postCount = (db.prepare('SELECT count(*) as count FROM posts').get() as { count: number }).count;
if (postCount === 0) {
  console.log('Seeding posts...');
  const insertPost = db.prepare(`
    INSERT INTO posts (id, authorId, content, media, mediaType, type, visibility, likes, comments, shares, views, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  POSTS.forEach((p: any) => {
    try {
      insertPost.run(p.id, p.authorId, p.content, p.media || '', p.mediaType || 'image', p.type || 'post', p.visibility || 'public', p.likes || 0, p.comments || 0, p.shares || 0, p.views || 0, p.timestamp);
    } catch (e) {
      console.error("Error seeding post:", p.id, e);
    }
  });
}

// 3. Clubs
const clubCount = (db.prepare('SELECT count(*) as count FROM clubs').get() as { count: number }).count;
if (clubCount === 0) {
  console.log('Seeding clubs...');
  const insertClub = db.prepare(`
    INSERT INTO clubs (id, name, branch, logo, members, wins, points, xp, bio, isVerified, chemistryScore)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  CLUBS.forEach((c: any) => {
    try {
      insertClub.run(c.id, c.name, c.branch, c.logo, c.members, c.wins, c.points, c.xp, c.bio, c.isVerified ? 1 : 0, c.chemistryScore);
    } catch (e) {}
  });
}

// 4. Courts
const courtCount = (db.prepare('SELECT count(*) as count FROM courts').get() as { count: number }).count;
if (courtCount === 0) {
  console.log('Seeding courts...');
  const insertCourt = db.prepare(`
    INSERT INTO courts (id, name, location, lat, lng, price, currency, rating, image, occupancy, sport, description, maxPlayers, positions)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  COURTS.forEach((c: any) => {
    try {
      insertCourt.run(c.id, c.name, c.location, c.lat, c.lng, c.price, c.currency, c.rating, c.image, c.occupancy, c.sport, c.description, c.maxPlayers, JSON.stringify(c.positions || {}));
    } catch (e) {
      console.error("Error seeding court:", c.name, e);
    }
  });
}

// 5. Matches
const matchCount = (db.prepare('SELECT count(*) as count FROM matches').get() as { count: number }).count;
if (matchCount === 0) {
  console.log('Seeding matches...');
  const insertMatch = db.prepare(`
    INSERT INTO matches (id, sport, teamA_name, teamA_logo, teamA_score, teamB_name, teamB_logo, teamB_score, status, minute, timestamp, city, latitude, longitude)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  MATCHS.forEach((m: any) => {
    try {
      insertMatch.run(m.id, m.sport, m.teamA.name, m.teamA.logo, m.teamA.score, m.teamB.name, m.teamB.logo, m.teamB.score, m.status, m.minute, m.timestamp, m.city || '', m.latitude || 0, m.longitude || 0);
    } catch (e) {}
  });
}

// 6. Tournaments
const tournamentCount = (db.prepare('SELECT count(*) as count FROM tournaments').get() as { count: number }).count;
if (tournamentCount === 0) {
  console.log('Seeding tournaments...');
  const insertTournament = db.prepare(`
    INSERT INTO tournaments (id, name, sport, status, image, teams, matches)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  TOURNAMENTS.forEach((t: any) => {
    try {
      insertTournament.run(
        t.id, 
        t.name, 
        t.sport, 
        t.status, 
        t.image, 
        JSON.stringify(t.teams || []), 
        JSON.stringify(t.matches || [])
      );
    } catch (e) {}
  });
}


// SEED ADDITIONAL TEST DATA
db.prepare('INSERT OR IGNORE INTO users (id, name, username, email, password, role, membershipTier, VtCoinBalance, xp, branch, level, rank) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(
  'u0000000-0000-0000-0000-000000000002',
  'Mehmet Kaya',
  'mehmetkaya',
  'mehmet.k@example.com',
  'password123',
  'Athlete',
  'Premium',
  2000,
  8000,
  'Basketball',
  'Advanced',
  'DIAMOND'
);

// SEED FOLLOW REQUEST
db.prepare('INSERT OR IGNORE INTO follow_requests (id, requesterId, targetId, status) VALUES (?, ?, ?, ?)').run(
  'freq_seed_1',
  '1', // Yusuf Tekmil
  'u0000000-0000-0000-0000-000000000002',
  'pending'
);

for(let i=0; i<10; i++) {
    db.prepare('INSERT OR IGNORE INTO posts (id, authorId, content, mediaType) VALUES (?, ?, ?, ?)').run(`p_seed_${i}`, USERS[0].id, `Seed post ${i}`, 'image');
}
for(let i=0; i<10; i++) {
    db.prepare('INSERT OR IGNORE INTO post_comments (id, post_id, user_id, content) VALUES (?, ?, ?, ?)').run(`c_seed_${i}`, `p_seed_0`, USERS[0].id, `Seed comment ${i}`);
}
for(let i=0; i<10; i++) {
    db.prepare('INSERT OR IGNORE INTO transactions (id, user_id, amount, description, type) VALUES (?, ?, ?, ?, ?)').run(`tx_seed_${i}`, USERS[0].id, -10 * i, `Test transaction`, 'purchase');
}
for(let i=0; i<5; i++) {
    db.prepare('INSERT OR IGNORE INTO trainers (id, user_id, experience_years, hourly_rate, specialties) VALUES (?, ?, ?, ?, ?)').run(`tr_seed_${i}`, USERS[0].id, 5, 50, '["Tennis"]');
}
for(let i=0; i<5; i++) {
    db.prepare('INSERT OR IGNORE INTO lessons (id, trainer_id, student_id, court_id, start_time, end_time, price, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(`l_seed_${i}`, `tr_seed_0`, USERS[0].id, 'c1', '2026-05-09 10:00:00', '2026-05-09 11:00:00', 50, 'PENDING');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
  apiVersion: '2026-04-22.dahlia'
});

// Security Utils
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "12345678901234567890123456789012";
const IV_LENGTH = 16; 

function encrypt(text: string) {
  let iv = crypto.randomBytes(IV_LENGTH);
  let cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  const httpServer = http.createServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    socket.on("join", (userId) => {
      socket.join(userId);
    });

    socket.on("subscribe_match", (matchId) => {
      socket.join(`match_${matchId}`);
    });

    socket.on("unsubscribe_match", (matchId) => {
      socket.leave(`match_${matchId}`);
    });
  });

  // ========== LIVE SCORE SIMULATION ==========
  setInterval(() => {
    try {
      const liveMatches = db.prepare("SELECT * FROM matches WHERE status = 'live'").all() as any[];
      liveMatches.forEach(match => {
        let updated = false;
        let { teamA_score, teamB_score, minute } = match;

        // Increase minute
        if (minute < 90) {
          minute += 1;
          updated = true;
        } else if (minute >= 90 && Math.random() > 0.8) {
           // Randomly finish match
           db.prepare("UPDATE matches SET status = 'finished' WHERE id = ?").run(match.id);
           io.emit("match_status_update", { matchId: match.id, status: 'finished' });
           return;
        }

        // Randomly score goal (very low probability per minute simulation)
        if (Math.random() > 0.95) {
          if (Math.random() > 0.5) {
            teamA_score += 1;
          } else {
            teamB_score += 1;
          }
          updated = true;
        }

        if (updated) {
          db.prepare("UPDATE matches SET teamA_score = ?, teamB_score = ?, minute = ? WHERE id = ?")
            .run(teamA_score, teamB_score, minute, match.id);
          
          const updateData = {
            matchId: match.id,
            teamA_score,
            teamB_score,
            minute,
            status: match.status
          };

          io.to(`match_${match.id}`).emit("score_update", updateData);
          io.emit("global_score_update", updateData); // For Feed update
        }
      });
    } catch (e) {
      console.error("Live Score Simulation Error:", e);
    }
  }, 10000); // Every 10 seconds for demo purposes

  app.use(cors());
  app.use('/api/v1/payments/webhook', express.raw({ type: 'application/json' }));
  app.use(express.json());

  const API_V1 = "/api/v1";

  // ========== POSTS ==========
  // ========== POSTS FEED ALGORITHM ==========
  app.get(`${API_V1}/posts/following/:userId`, (req, res) => {
    const { userId } = req.params;
    try {
      // 1. Takip edilen kullanıcıları al
      const followingUsers = db.prepare('SELECT followingId FROM follows WHERE followerId = ?').all(userId) as any[];
      const userIds = followingUsers.map(f => f.followingId);
      userIds.push(userId); // Kendi gönderilerini de görsün

      // 2. Takip edilen kulüpleri al
      const followedClubs = db.prepare('SELECT clubId FROM follow_clubs WHERE userId = ?').all(userId) as any[];
      const clubIds = followedClubs.map(c => c.clubId);

      // 3. Taraftarı olunan takımları al (Fan Teams)
      const fanTeams = db.prepare('SELECT teamId FROM user_fan_teams WHERE userId = ?').all(userId) as any[];
      const fanTeamIds = fanTeams.map(t => t.teamId);

      // Gönderileri getir (Takip edilen kişiler, kulüpler veya favori takımlar tarafından paylaşılanlar)
      const allAuthorIds = [...userIds, ...clubIds, ...fanTeamIds];
      
      let posts: any[] = [];
      
      if (allAuthorIds.length === 0 || (allAuthorIds.length === 1 && allAuthorIds[0] === userId)) {
        // FALLBACK: Kullanıcı kimseyi takip etmiyorsa veya sadece kendini takip ediyorsa boş ekran göstermemek için
        // Platformun en güncel ve popüler (mock-user-0, t1, t2 veya en son atılan 10) gönderileriniöneri olarak gösteririz.
        // Bu "Takip Ediliyor" sekmesini yeni kullanıcılar için canlandırır.
        const query = `
          SELECT * FROM posts 
          WHERE authorId != ?
          ORDER BY timestamp DESC 
          LIMIT 20
        `;
        posts = db.prepare(query).all(userId) as any[];
      } else {
        const placeholders = allAuthorIds.map(() => '?').join(',');
        const query = `
          SELECT * FROM posts 
          WHERE authorId IN (${placeholders})
          ORDER BY timestamp DESC 
          LIMIT 50
        `;
        posts = db.prepare(query).all(...allAuthorIds) as any[];
      }
      posts.forEach(p => attachPostMetrics(p));

      res.json({
        content: posts,
        totalElements: posts.length,
        totalPages: 1,
        size: 50,
        number: 0
      });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/posts/feed`, (req, res) => {
    try {
      // Only get normal posts, reels, polls in the feed
      const posts = db.prepare(`SELECT * FROM posts WHERE type IN ('post', 'reel', 'poll', 'card') ORDER BY timestamp DESC LIMIT 50`).all() as any[];
      posts.forEach(p => attachPostMetrics(p));
      res.json({
        content: posts,
        totalElements: posts.length,
        totalPages: 1,
        size: 50,
        number: 0
      });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/posts/stories`, (req, res) => {
    try {
      // Fetch active stories (we could filter by expiresAt if we had it, for now just type='story' in last 24 hours conceptually, we'll just filter by type='story' for simplicity or add timestamp check)
      // using timestamp since we didn't add expiresAt to SQLite schema initially
      const yesterday = new Date();
      yesterday.setHours(yesterday.getHours() - 24);
      const posts = db.prepare(`SELECT * FROM posts WHERE type = 'story' AND timestamp > ? ORDER BY timestamp ASC`).all(yesterday.toISOString()) as any[];
      posts.forEach(p => attachPostMetrics(p));
      res.json(posts);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/posts`, (req, res) => {
    try {
      const posts = db.prepare('SELECT * FROM posts ORDER BY timestamp DESC LIMIT 50').all() as any[];
      posts.forEach(p => attachPostMetrics(p));
      res.json({
        content: posts,
        totalElements: posts.length,
        totalPages: 1,
        size: 50,
        number: 0
      });
    } catch (e) {
      handleError(e, res);
    }
  });

  function attachPostMetrics(p: any) {
    const likedBy = db.prepare('SELECT userId FROM liked_posts WHERE postId = ?').all(p.id) as { userId: string }[];
    p.likedBy = likedBy.map(l => l.userId);

    const savedBy = db.prepare('SELECT userId FROM saved_posts WHERE postId = ?').all(p.id) as { userId: string }[];
    p.savedBy = savedBy.map(s => s.userId);

    const repostedBy = db.prepare('SELECT userId FROM reposted_posts WHERE postId = ?').all(p.id) as { userId: string }[];
    p.repostedBy = repostedBy.map(r => r.userId);

    const storySharedBy = db.prepare('SELECT userId FROM story_shared_posts WHERE postId = ?').all(p.id) as { userId: string }[];
    p.storySharedBy = storySharedBy.map(s => s.userId);
  }

  app.get(`${API_V1}/posts/:postId/comments`, (req, res) => {
    try {
      const comments = db.prepare('SELECT * FROM post_comments WHERE post_id = ? ORDER BY created_at ASC').all(req.params.postId);
      res.json(comments);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/posts/:postId/comments`, (req, res) => {
    try {
      const { userId, content } = req.body;
      const postId = req.params.postId;
      const id = `c_${Date.now()}`;
      db.prepare('INSERT INTO post_comments (id, post_id, user_id, content) VALUES (?, ?, ?, ?)').run(id, postId, userId, content);
      
      // Increment comment count in posts table
      db.prepare('UPDATE posts SET comments = comments + 1 WHERE id = ?').run(postId);
      
      const comment = db.prepare('SELECT * FROM post_comments WHERE id = ?').get(id);
      res.status(201).json(comment);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/posts`, (req, res) => {
    try {
      const { authorId, content, media, mediaType, type, visibility } = req.body;
      const id = `p-${Date.now()}`;
      const timestamp = new Date().toISOString();
      db.prepare('INSERT INTO posts (id, authorId, content, media, mediaType, type, visibility, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(id, authorId, content, media || '', mediaType || 'image', type || 'post', visibility || 'public', timestamp);
      
      const newPost = db.prepare('SELECT * FROM posts WHERE id = ?').get(id) as any;
      if (newPost) {
        newPost.likedBy = [];
        newPost.savedBy = [];
        newPost.repostedBy = [];
        newPost.storySharedBy = [];
      }
      res.status(201).json(newPost);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/posts/:id/like`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
      const userExists = db.prepare('SELECT 1 FROM users WHERE id = ?').get(userId);
      if (!userExists) return res.status(404).json({ error: 'User not found' });
      
      const postExists = db.prepare('SELECT 1 FROM posts WHERE id = ?').get(postId);
      if (!postExists) return res.status(404).json({ error: 'Post not found' });

      const existing = db.prepare('SELECT 1 FROM liked_posts WHERE userId = ? AND postId = ?').get(userId, postId);
      
      if (existing) {
        db.prepare('DELETE FROM liked_posts WHERE userId = ? AND postId = ?').run(userId, postId);
        db.prepare('UPDATE posts SET likes = MAX(0, likes - 1) WHERE id = ?').run(postId);
      } else {
        db.prepare('INSERT INTO liked_posts (userId, postId) VALUES (?, ?)').run(userId, postId);
        db.prepare('UPDATE posts SET likes = likes + 1 WHERE id = ?').run(postId);
      }
      
      const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(postId) as any;
      if (post) {
        const likedBy = db.prepare('SELECT userId FROM liked_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.likedBy = likedBy.map(l => l.userId);
        
        const savedBy = db.prepare('SELECT userId FROM saved_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.savedBy = savedBy.map(s => s.userId);

        const repostedBy = db.prepare('SELECT userId FROM reposted_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.repostedBy = repostedBy.map(r => r.userId);

        const storySharedBy = db.prepare('SELECT userId FROM story_shared_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.storySharedBy = storySharedBy.map(s => s.userId);
      }
      res.json(post);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/posts/:id/save`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
      const userExists = db.prepare('SELECT 1 FROM users WHERE id = ?').get(userId);
      if (!userExists) return res.status(404).json({ error: 'User not found' });
      
      const postExists = db.prepare('SELECT 1 FROM posts WHERE id = ?').get(postId);
      if (!postExists) return res.status(404).json({ error: 'Post not found' });

      const existing = db.prepare('SELECT 1 FROM saved_posts WHERE userId = ? AND postId = ?').get(userId, postId);
      
      if (existing) {
        db.prepare('DELETE FROM saved_posts WHERE userId = ? AND postId = ?').run(userId, postId);
        db.prepare('UPDATE posts SET saves = MAX(0, saves - 1) WHERE id = ?').run(postId);
      } else {
        db.prepare('INSERT INTO saved_posts (userId, postId) VALUES (?, ?)').run(userId, postId);
        db.prepare('UPDATE posts SET saves = saves + 1 WHERE id = ?').run(postId);
      }
      
      const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(postId) as any;
      if (post) {
        const likedBy = db.prepare('SELECT userId FROM liked_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.likedBy = likedBy.map(l => l.userId);
        
        const savedBy = db.prepare('SELECT userId FROM saved_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.savedBy = savedBy.map(s => s.userId);

        const repostedBy = db.prepare('SELECT userId FROM reposted_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.repostedBy = repostedBy.map(r => r.userId);

        const storySharedBy = db.prepare('SELECT userId FROM story_shared_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.storySharedBy = storySharedBy.map(s => s.userId);
      }
      res.json(post);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/posts/:id/repost`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
      const userExists = db.prepare('SELECT 1 FROM users WHERE id = ?').get(userId);
      if (!userExists) return res.status(404).json({ error: 'User not found' });
      
      const postExists = db.prepare('SELECT 1 FROM posts WHERE id = ?').get(postId);
      if (!postExists) return res.status(404).json({ error: 'Post not found' });

      const existing = db.prepare('SELECT 1 FROM reposted_posts WHERE userId = ? AND postId = ?').get(userId, postId);
      
      if (existing) {
        db.prepare('DELETE FROM reposted_posts WHERE userId = ? AND postId = ?').run(userId, postId);
        db.prepare('UPDATE posts SET shares = MAX(0, shares - 1) WHERE id = ?').run(postId);
      } else {
        db.prepare('INSERT INTO reposted_posts (userId, postId) VALUES (?, ?)').run(userId, postId);
        db.prepare('UPDATE posts SET shares = shares + 1 WHERE id = ?').run(postId);
      }
      
      const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(postId) as any;
      if (post) {
        const likedBy = db.prepare('SELECT userId FROM liked_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.likedBy = likedBy.map(l => l.userId);
        
        const savedBy = db.prepare('SELECT userId FROM saved_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.savedBy = savedBy.map(s => s.userId);

        const repostedBy = db.prepare('SELECT userId FROM reposted_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.repostedBy = repostedBy.map(r => r.userId);

        const storySharedBy = db.prepare('SELECT userId FROM story_shared_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.storySharedBy = storySharedBy.map(s => s.userId);
      }
      res.json(post);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/posts/:id/share-story`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
      const userExists = db.prepare('SELECT 1 FROM users WHERE id = ?').get(userId);
      if (!userExists) return res.status(404).json({ error: 'User not found' });
      
      const postExists = db.prepare('SELECT 1 FROM posts WHERE id = ?').get(postId);
      if (!postExists) return res.status(404).json({ error: 'Post not found' });

      const existing = db.prepare('SELECT 1 FROM story_shared_posts WHERE userId = ? AND postId = ?').get(userId, postId);
      
      if (existing) {
        db.prepare('DELETE FROM story_shared_posts WHERE userId = ? AND postId = ?').run(userId, postId);
        db.prepare('UPDATE posts SET story_shares = MAX(0, story_shares - 1) WHERE id = ?').run(postId);
      } else {
        db.prepare('INSERT INTO story_shared_posts (userId, postId) VALUES (?, ?)').run(userId, postId);
        db.prepare('UPDATE posts SET story_shares = story_shares + 1 WHERE id = ?').run(postId);
      }
      
      const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(postId) as any;
      if (post) {
        const likedBy = db.prepare('SELECT userId FROM liked_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.likedBy = likedBy.map(l => l.userId);
        
        const savedBy = db.prepare('SELECT userId FROM saved_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.savedBy = savedBy.map(s => s.userId);

        const repostedBy = db.prepare('SELECT userId FROM reposted_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.repostedBy = repostedBy.map(r => r.userId);

        const storySharedBy = db.prepare('SELECT userId FROM story_shared_posts WHERE postId = ?').all(postId) as { userId: string }[];
        post.storySharedBy = storySharedBy.map(s => s.userId);
      }
      res.json(post);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  // ========== USERS & AUTH ==========
  const jsonFields = ['extraDetails', 'trustScore', 'lookingForMates', 'mateGroups', 'healthData'];
  const booleanFields = ['isVerified', 'hasStory', 'isLive'];

  const adaptUser = (user: any) => {
    if (!user) return null;
    const adapted = { ...user };
    if (adapted.password) delete adapted.password;
    
    jsonFields.forEach(field => {
      if (adapted[field] && typeof adapted[field] === 'string') {
        try {
          adapted[field] = JSON.parse(adapted[field]);
        } catch (e) {
          adapted[field] = field === 'extraDetails' ? {} : [];
        }
      }
    });

    booleanFields.forEach(field => {
      if (adapted[field] !== undefined) {
        adapted[field] = !!adapted[field];
      }
    });

    return adapted;
  };

  app.get(`${API_V1}/users`, (req, res) => {
    try {
      const users = db.prepare('SELECT * FROM users').all();
      res.json(users.map(u => adaptUser(u)));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/users/:id`, (req, res) => {
    try {
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id) as any;
      if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı." });
      res.json(adaptUser(user));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/auth/login`, async (req, res) => {
    try {
      const { identifier, password } = req.body;
      const user = db.prepare('SELECT * FROM users WHERE email = ? OR username = ?').get(identifier, identifier) as any;
      
      if (!user) return res.status(401).json({ error: "Geçersiz şifre veya kullanıcı adı." });

      const isMatch = (password === user.password) || (user.password.startsWith('$') && await bcrypt.compare(password, user.password));
      if (!isMatch) return res.status(401).json({ error: "Geçersiz şifre veya kullanıcı adı." });

      res.json({ token: "jwt_" + Date.now(), user: adaptUser(user) });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/auth/register`, async (req, res) => {
    try {
      const { name, username, email, phoneNumber, password, membershipTier } = req.body;
      
      // Simple validation
      if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) return res.status(400).json({ error: "E-posta kullanımda." });
      
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const id = `u_${Date.now()}`;
      
      db.prepare(`
        INSERT INTO users (id, name, username, email, phoneNumber, password, avatar, role, membershipTier)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(id, name, username, email, phoneNumber, hashedPassword, `https://i.pravatar.cc/150?u=${id}`, 'Athlete', membershipTier || 'Standart');

      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
      res.status(201).json({ token: "jwt_" + Date.now(), user: adaptUser(user) });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/auth/check-username`, (req, res) => {
    try {
      const { username } = req.body;
      const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
      res.json({ available: !user });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/auth/:provider/url`, (req, res) => {
    const provider = req.params.provider;
    const redirectUri = req.query.redirect_uri as string;
    
    // Determine whether to use simulated/mock OAuth or build full actual URL
    const isMock = process.env.USE_MOCK_OAUTH === 'true' ||
      (provider === 'google' && !process.env.GOOGLE_CLIENT_ID) ||
      (provider === 'instagram' && !process.env.INSTAGRAM_CLIENT_ID) ||
      (provider === 'tiktok' && !process.env.TIKTOK_CLIENT_ID);

    if (isMock) {
      res.json({ url: `${req.protocol}://${req.get('host')}/auth/mock/${provider}?redirect_uri=${encodeURIComponent(redirectUri)}` });
    } else {
      let oauthUrl = '';
      if (provider === 'google') {
        const params = new URLSearchParams({
          client_id: process.env.GOOGLE_CLIENT_ID!,
          redirect_uri: redirectUri,
          response_type: 'code',
          scope: 'openid email profile',
          access_type: 'offline',
          prompt: 'select_account'
        });
        oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
      } else if (provider === 'instagram') {
        const params = new URLSearchParams({
          client_id: process.env.INSTAGRAM_CLIENT_ID!,
          redirect_uri: redirectUri,
          response_type: 'code',
          scope: 'user_profile,user_media'
        });
        oauthUrl = `https://api.instagram.com/oauth/authorize?${params.toString()}`;
      } else if (provider === 'tiktok') {
        const params = new URLSearchParams({
          client_key: process.env.TIKTOK_CLIENT_ID!,
          redirect_uri: redirectUri,
          response_type: 'code',
          scope: 'user.info.basic'
        });
        oauthUrl = `https://www.tiktok.com/v2/auth/authorize/?${params.toString()}`;
      } else {
        return res.status(400).json({ error: 'Bilinmeyen provider.' });
      }
      res.json({ url: oauthUrl });
    }
  });

  app.get('/auth/mock/:provider', (req, res) => {
    const provider = req.params.provider;
    const redirectUri = req.query.redirect_uri as string;

    // Design-focused page for mock portal
    let brandColor = '#EA4335'; // Google
    let brandGlow = 'rgba(234, 67, 37, 0.2)';
    let title = 'Google ile Giriş Yap';
    let themeBg = 'linear-gradient(135deg, #0e0f14 0%, #151821 100%)';
    
    if (provider === 'instagram') {
      brandColor = '#E4405F';
      brandGlow = 'rgba(228, 64, 95, 0.2)';
      title = 'Instagram ile Giriş Yap';
      themeBg = 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)';
    } else if (provider === 'tiktok') {
      brandColor = '#00f2fe';
      brandGlow = 'rgba(0, 242, 254, 0.4)';
      title = 'TikTok ile Giriş Yap';
      themeBg = 'linear-gradient(180deg, #010101 0%, #0d0f12 100%)';
    }

    // Interactive Pre-configured Sports Profiles
    const mockProfiles = [
      { name: 'Yusuf TEKMIL', email: 'yusuftekmil@vitaplatz.com', avatar: 'https://i.pravatar.cc/150?u=yusuf', branch: 'Football', level: 'Elite', sportRole: 'Orta Saha' },
      { name: 'Ali Öztürk', email: 'ali@vitaplatz.com', avatar: 'https://i.pravatar.cc/150?u=ali', branch: 'Basketball', level: 'Professional', sportRole: 'Oyun Kurucu' },
      { name: 'Melisa Yıldız', email: 'melisa@vitaplatz.com', avatar: 'https://i.pravatar.cc/150?u=melisa', branch: 'Tennis', level: 'Professional', sportRole: 'Tekler' },
      { name: 'Caner Kurt', email: 'caner@vitaplatz.com', avatar: 'https://i.pravatar.cc/150?u=caner', branch: 'MMA', level: 'Elite', sportRole: 'Hafif Sıklet' }
    ];

    let presetHtml = '';
    for (const p of mockProfiles) {
      presetHtml += `
        <div class="preset-item" onclick="loginPreset('${p.name}', '${p.email}', '${p.avatar}', '${p.branch}', '${p.level}', '${p.sportRole}')">
          <div class="profile-details">
            <img src="${p.avatar}" alt="${p.name}" class="avatar">
            <div>
              <div class="name">${p.name}</div>
              <div class="email">${p.email}</div>
            </div>
          </div>
          <span class="badge">${p.branch}</span>
        </div>
      `;
    }

    res.send(`
      <!DOCTYPE html>
      <html lang="tr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>VitaPlatz Secure Simulated Sign-In (${provider})</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
        <style>
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            background: \${themeBg};
            color: #ffffff;
            font-family: 'Inter', sans-serif;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-x: hidden;
          }
          .card {
            background: rgba(13, 14, 20, 0.85);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 28px;
            width: 100%;
            max-width: 460px;
            padding: 36px;
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6), 0 0 40px \${brandGlow};
            text-align: center;
            animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.96) translateY(10px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
          .provider-logo {
            width: 60px;
            height: 60px;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
            font-size: 26px;
            font-weight: 800;
          }
          h2 {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 22px;
            font-weight: 700;
            margin-bottom: 8px;
            letter-spacing: -0.02em;
          }
          .sub {
            font-size: 13px;
            color: rgba(255, 255, 255, 0.5);
            margin-bottom: 28px;
          }
          .section-title {
            text-align: left;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: rgba(255, 255, 255, 0.4);
            margin-bottom: 12px;
          }
          .preset-list {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 24px;
          }
          .preset-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 12px 16px;
            border-radius: 16px;
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
            text-align: left;
          }
          .preset-item:hover {
            background: rgba(255, 255, 255, 0.08);
            border-color: \${brandColor};
            transform: translateY(-2px);
          }
          .profile-details {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .avatar {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            object-fit: cover;
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .name {
            font-size: 13px;
            font-weight: 600;
          }
          .email {
            font-size: 11px;
            color: rgba(255, 255, 255, 0.4);
            margin-top: 2px;
          }
          .badge {
            font-size: 10px;
            font-weight: 700;
            padding: 4px 8px;
            border-radius: 20px;
            background: \${brandColor}22;
            color: \${brandColor};
            border: 1px solid \${brandColor}44;
          }
          .divider {
            position: relative;
            margin: 24px 0;
            text-align: center;
          }
          .divider::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            width: 100%;
            height: 1px;
            background: rgba(255, 255, 255, 0.1);
          }
          .divider-text {
            position: relative;
            z-index: 2;
            background: #0d0e14;
            padding: 0 12px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.1em;
            color: rgba(255, 255, 255, 0.4);
            text-transform: uppercase;
          }
          .form-group {
            text-align: left;
            margin-bottom: 16px;
          }
          label {
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: rgba(255, 255, 255, 0.4);
            margin-left: 4px;
            margin-bottom: 6px;
            display: block;
          }
          input, select {
            width: 100%;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 12px 16px;
            color: #ffffff;
            font-family: inherit;
            font-size: 13px;
            transition: all 0.2s;
            outline: none;
          }
          input:focus, select:focus {
            border-color: \${brandColor};
            background: rgba(255, 255, 255, 0.08);
            box-shadow: 0 0 12px \${brandGlow};
          }
          .btn-login {
            width: 100%;
            background: \${brandColor};
            color: \${provider === 'google' ? '#12141c' : '#ffffff'};
            font-weight: 700;
            font-size: 14px;
            border: none;
            padding: 14px;
            border-radius: 14px;
            cursor: pointer;
            margin-top: 10px;
            transition: all 0.2s;
            font-family: 'Space Grotesk', sans-serif;
            letter-spacing: -0.01em;
          }
          .btn-login:hover {
            opacity: 0.95;
            transform: translateY(-1px);
            box-shadow: 0 8px 24px \${brandGlow};
          }
          .logo-text {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 800;
            letter-spacing: -0.012em;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="provider-logo" style="color: \${brandColor}">
            \${provider === 'google' ? '<span class="logo-text">G</span>' : provider === 'instagram' ? '<span class="logo-text">I</span>' : '<span class="logo-text">T</span>'}
          </div>
          <h2>\${title}</h2>
          <p class="sub">VitaPlatz güvenli test ağacına bağlanın.</p>

          <h3 class="section-title">Hızlı Sporcu Hesabı Seç</h3>
          <div class="preset-list">
            \${presetHtml}
          </div>

          <div class="divider">
            <span class="divider-text">veya yeni hesap oluştur</span>
          </div>

          <form id="custom-form" onsubmit="loginCustom(event)">
            <div class="form-group">
              <label>Ad Soyad</label>
              <input type="text" id="cust-name" placeholder="Örn: Caner Kurt" required>
            </div>
            <div class="form-group">
              <label>E-posta Adresi</label>
              <input type="email" id="cust-email" placeholder="ornek@vitaplatz.com" required>
            </div>
            <div class="grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;">
              <div class="form-group">
                <label>Branş</label>
                <select id="cust-branch">
                  <option value="Football">Futbol</option>
                  <option value="Basketball">Basketbol</option>
                  <option value="Tennis">Tenis</option>
                  <option value="MMA">MMA</option>
                  <option value="Swimming">Yüzme</option>
                  <option value="Running">Koşu</option>
                </select>
              </div>
              <div class="form-group">
                <label>Seviye</label>
                <select id="cust-level">
                  <option value="Amateur">Amatör</option>
                  <option value="Intermediate">Orta</option>
                  <option value="Advanced">İleri Seviye</option>
                  <option value="Professional">Profesyonel</option>
                  <option value="Elite">Elit</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn-login">Yeni Profille Giriş Yap</button>
          </form>
        </div>

        <script>
          const redirectUri = "\${redirectUri}";
          const provider = "\${provider}";

          function handleSuccess(userDetails) {
            // Encode details in mock code to parse safely in callback
            const code = 'mock_' + provider + '_' + btoa(unescape(encodeURIComponent(JSON.stringify(userDetails))));
            window.location.href = redirectUri + '?code=' + code + '&provider=' + provider;
          }

          function loginPreset(name, email, avatar, branch, level, sportRole) {
            handleSuccess({ name, email, avatar, branch, level, sportRole });
          }

          function loginCustom(e) {
            e.preventDefault();
            const name = document.getElementById('cust-name').value;
            const email = document.getElementById('cust-email').value;
            const branch = document.getElementById('cust-branch').value;
            const level = document.getElementById('cust-level').value;
            const avatar = 'https://i.pravatar.cc/150?u=' + encodeURIComponent(email);
            
            const roles = {
              'Football': 'Futbolcu',
              'Basketball': 'Oyun Kurucu',
              'Tennis': 'Tekler oyuncusu',
              'MMA': 'Uzak Doğu Sporcusu',
              'Swimming': 'Yüzücü',
              'Running': 'Koşucu'
            };
            const sportRole = roles[branch] || 'Sporcu';

            handleSuccess({ name, email, avatar, branch, level, sportRole });
          }
        </script>
      </body>
      </html>
    `);
  });

  app.get('/auth/callback', (req, res) => {
    const code = req.query.code || '';
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>VitaPlatz - Bağlanıyor</title>
          <style>
            body {
              background: #0d0e12;
              color: #ffffff;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
            }
            .spinner {
              width: 40px;
              height: 40px;
              border: 3px solid rgba(255, 255, 255, 0.1);
              border-radius: 50%;
              border-top-color: #a3e635; /* Lime accent */
              animation: spin 1s ease-in-out infinite;
            }
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
            h3 {
              margin-top: 20px;
              font-weight: 600;
              letter-spacing: -0.025em;
            }
            p {
              font-size: 13px;
              opacity: 0.6;
              margin-top: -5px;
            }
          </style>
        </head>
        <body>
          <div class="spinner"></div>
          <h3>Bağlantı Kuruluyor...</h3>
          <p>Bu pencere otomatik olarak kapanacaktır.</p>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', code: '${code}' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
        </body>
      </html>
    `);
  });

  app.post(`${API_V1}/auth/oauth-callback`, async (req, res) => {
    const { provider, code } = req.body;
    
    try {
      let simulatedEmail = '';
      let simulatedName = '';
      let simulatedUsername = '';
      let avatar = '';
      let branch = 'Football';
      let level = 'Amateur';
      let sportRole = 'Sporcu';

      if (code && code.startsWith('mock_')) {
        // Decode simulated profile details
        try {
          const parts = code.split('_');
          // parts[0] is 'mock', parts[1] is provider, parts[2] is the base64-encoded user details
          const base64Data = parts[2];
          const jsonStr = decodeURIComponent(escape(Buffer.from(base64Data, 'base64').toString('ascii')));
          const details = JSON.parse(jsonStr);
          
          simulatedEmail = details.email || `mock_${provider}_${Date.now()}@example.com`;
          simulatedName = details.name || `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`;
          simulatedUsername = simulatedEmail.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
          avatar = details.avatar || `https://i.pravatar.cc/150?u=${simulatedEmail}`;
          branch = details.branch || 'Football';
          level = details.level || 'Amateur';
          sportRole = details.sportRole || 'Sporcu';
        } catch (err) {
          // Fallback if parsing fails
          simulatedEmail = `mock_${provider}@example.com`;
          simulatedName = `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`;
          simulatedUsername = `${provider}_user_${Date.now().toString().slice(-4)}`;
          avatar = `https://i.pravatar.cc/150?u=${simulatedEmail}`;
        }
      } else {
        // --- REAL OAUTH EXCHANGE VIA THIRD PARTY APIs ---
        // Exchanging standard code for token
        if (provider === 'google') {
          const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
              code,
              client_id: process.env.GOOGLE_CLIENT_ID!,
              client_secret: process.env.GOOGLE_CLIENT_SECRET!,
              redirect_uri: `${req.protocol}://${req.get('host')}/auth/callback`,
              grant_type: 'authorization_code'
            })
          });
          
          if (!tokenRes.ok) {
            throw new Error(`Google token exchange failed: ${await tokenRes.text()}`);
          }
          
          const tokenData = await tokenRes.json();
          const pRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${tokenData.access_token}` }
          });
          
          if (!pRes.ok) {
            throw new Error(`Failed to fetch Google profile: ${await pRes.text()}`);
          }
          
          const profile = await pRes.json();
          simulatedEmail = profile.email;
          simulatedName = profile.name || profile.given_name;
          simulatedUsername = simulatedEmail.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
          avatar = profile.picture || `https://i.pravatar.cc/150?u=${simulatedEmail}`;
        } else if (provider === 'instagram') {
          // Exchange Instagram basic code
          const tokenRes = await fetch('https://api.instagram.com/oauth/access_token', {
            method: 'POST',
            body: new URLSearchParams({
              client_id: process.env.INSTAGRAM_CLIENT_ID!,
              client_secret: process.env.INSTAGRAM_CLIENT_SECRET!,
              grant_type: 'authorization_code',
              redirect_uri: `${req.protocol}://${req.get('host')}/auth/callback`,
              code
            })
          });
          
          if (!tokenRes.ok) {
            throw new Error(`Instagram token exchange failed: ${await tokenRes.text()}`);
          }
          
          const tokenData = await tokenRes.json();
          const graphRes = await fetch(`https://graph.instagram.com/me?fields=id,username&access_token=${tokenData.access_token}`);
          
          if (!graphRes.ok) {
            throw new Error(`Failed to fetch Instagram profile: ${await graphRes.text()}`);
          }
          
          const profile = await graphRes.json();
          simulatedUsername = profile.username;
          simulatedName = profile.username;
          simulatedEmail = `instagram_${profile.id}@instagram.com`;
          avatar = `https://i.pravatar.cc/150?u=${profile.username}`;
        } else if (provider === 'tiktok') {
          // Exchange TikTok auth code
          const tokenRes = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
              client_key: process.env.TIKTOK_CLIENT_ID!,
              client_secret: process.env.TIKTOK_CLIENT_SECRET!,
              code,
              grant_type: 'authorization_code',
              redirect_uri: `${req.protocol}://${req.get('host')}/auth/callback`,
            })
          });
          
          if (!tokenRes.ok) {
            throw new Error(`TikTok token exchange failed: ${await tokenRes.text()}`);
          }
          
          const tokenData = await tokenRes.json();
          const pRes = await fetch('https://open.tiktokapis.com/v2/user/info/', {
            headers: { Authorization: `Bearer ${tokenData.access_token}` }
          });
          
          if (!pRes.ok) {
            throw new Error(`Failed to fetch TikTok profile: ${await pRes.text()}`);
          }
          
          const profile = await pRes.json();
          const userObj = profile.data?.user || {};
          simulatedUsername = userObj.username || `tiktok_${Date.now()}`;
          simulatedName = userObj.display_name || userObj.username;
          simulatedEmail = `tiktok_${userObj.open_id || Date.now()}@tiktok.com`;
          avatar = userObj.avatar_url || `https://i.pravatar.cc/150?u=${simulatedUsername}`;
        } else {
          return res.status(400).json({ error: 'Geçersiz OAuth sağlayıcı.' });
        }
      }

      let user = db.prepare('SELECT * FROM users WHERE email = ?').get(simulatedEmail) as any;
      
      if (!user) {
        // Find if username already taken, if so make it unique
        let uCheck = db.prepare('SELECT id FROM users WHERE username = ?').get(simulatedUsername);
        if (uCheck) {
          simulatedUsername = `${simulatedUsername}_${Math.floor(Math.random() * 900 + 100)}`;
        }
        
        // Register new user automatically (fast registration algorithm)
        const id = `u_${Date.now()}`;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('oauth_dummy_password', salt);
        
        db.prepare(`
          INSERT INTO users (id, name, username, email, phoneNumber, password, avatar, role, membershipTier, VtCoinBalance, xp, branch, level, rank, streak, isVerified, hasStory, isLive, sportRole, extraDetails, trustScore, lookingForMates, mateGroups)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          id, 
          simulatedName, 
          simulatedUsername, 
          simulatedEmail, 
          '', 
          hashedPassword, 
          avatar, 
          'user', 
          'Standart', 
          800, // starting balance 
          100, // starting xp
          branch, 
          level, 
          'BRONZE', 
          1, 
          0, 
          0, 
          0, 
          sportRole, 
          JSON.stringify({}), 
          JSON.stringify({ score: 90, badge: 'Yeni Kullanıcı', reviewCount: 0, averageRating: 5 }), 
          JSON.stringify([]), 
          JSON.stringify([])
        );

        user = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
      }

      res.json({ token: "jwt_oauth_" + Date.now(), user: adaptUser(user) });
    } catch (e: any) {
      console.error("OAuth Callback Error:", e);
      res.status(500).json({ error: e.message || "OAuth doğrulaması sırasında bir hata oluştu." });
    }
  });

  app.post(`${API_V1}/auth/reset-password`, (req, res) => {
    const { identifier } = req.body;
    const user = db.prepare('SELECT id FROM users WHERE email = ? OR username = ?').get(identifier, identifier);
    if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı." });
    res.json({ success: true, message: "Şifre sıfırlama bağlantısı gönderildi (Simüle edildi)." });
  });

  // ========== FOLLOW REQUESTS ==========
  app.get(`${API_V1}/users/:id/follow-requests`, (req, res) => {
    try {
      const targetId = req.params.id;
      const requests = db.prepare(`
        SELECT fr.id, fr.requesterId, fr.targetId, fr.status, u.name, u.username, u.avatar 
        FROM follow_requests fr
        JOIN users u ON fr.requesterId = u.id
        WHERE fr.targetId = ? AND fr.status = 'pending'
      `).all(targetId) as any[];
      
      res.json(requests.map(r => ({
        id: r.id,
        requester: {
          id: r.requesterId,
          name: r.name,
          username: r.username,
          avatarUrl: r.avatar
        }
      })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/users/:id/sent-requests`, (req, res) => {
    try {
      const requesterId = req.params.id;
      const requests = db.prepare(`
        SELECT fr.id, fr.targetId, u.name, u.username, u.avatar 
        FROM follow_requests fr
        JOIN users u ON fr.targetId = u.id
        WHERE fr.requesterId = ? AND fr.status = 'pending'
      `).all(requesterId) as any[];
      
      res.json(requests.map(r => ({
        id: r.id,
        target: {
          id: r.targetId,
          name: r.name,
          username: r.username,
          avatarUrl: r.avatar
        }
      })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/users/:id/follow/:targetId`, (req, res) => {
    const requesterId = req.params.id;
    const targetId = req.params.targetId;
    
    const target = db.prepare('SELECT id FROM users WHERE id = ?').get(targetId) as any;
    if (!target) return res.status(404).json({ error: "User not found" });

    const existingFollow = db.prepare('SELECT * FROM follows WHERE followerId = ? AND followingId = ?').get(requesterId, targetId);
    if (existingFollow) return res.json("Already following");

    const existingRequest = db.prepare("SELECT * FROM follow_requests WHERE requesterId = ? AND targetId = ? AND status = 'pending'").get(requesterId, targetId);
    if (existingRequest) return res.json("Request already exists");

    const id = `freq_${Date.now()}`;
    db.prepare('INSERT INTO follow_requests (id, requesterId, targetId) VALUES (?, ?, ?)').run(id, requesterId, targetId);
    
    res.json("Follow request sent");
  });

  app.post(`${API_V1}/users/:id/unfollow/:targetId`, (req, res) => {
    const requesterId = req.params.id;
    const targetId = req.params.targetId;
    db.prepare('DELETE FROM follows WHERE followerId = ? AND followingId = ?').run(requesterId, targetId);
    db.prepare('DELETE FROM follow_requests WHERE requesterId = ? AND targetId = ?').run(requesterId, targetId);
    res.json({ success: true });
  });

  app.post(`${API_V1}/users/:id/follow-requests/:requestId/:action`, (req, res) => {
    const { requestId, action } = req.params;
    const request = db.prepare('SELECT * FROM follow_requests WHERE id = ?').get(requestId) as any;
    
    if (!request) return res.status(404).json({ error: "Request not found" });
    
    if (action === 'approve') {
      db.prepare("UPDATE follow_requests SET status = 'approved' WHERE id = ?").run(requestId);
      db.prepare('INSERT OR IGNORE INTO follows (followerId, followingId) VALUES (?, ?)').run(request.requesterId, request.targetId);
      res.json({ success: true });
    } else {
      db.prepare("UPDATE follow_requests SET status = 'rejected' WHERE id = ?").run(requestId);
      res.json({ success: true });
    }
  });

  app.get(`${API_V1}/social/state/:userId`, (req, res) => {
    try {
      const userId = req.params.userId;
      const following = db.prepare('SELECT followingId FROM follows WHERE followerId = ?').all(userId) as any[];
      const followedClubs = db.prepare('SELECT clubId FROM follow_clubs WHERE userId = ?').all(userId) as any[];
      const followedTournaments = db.prepare('SELECT tournamentId FROM follow_tournaments WHERE userId = ?').all(userId) as any[];
      const followedCourts = db.prepare('SELECT courtId FROM follow_courts WHERE userId = ?').all(userId) as any[];
      const clubMemberships = db.prepare('SELECT clubId, status FROM club_members WHERE userId = ?').all(userId) as any[];

      res.json({
        following: following.map(f => f.followingId),
        followedClubs: followedClubs.map(f => f.clubId),
        followedTournaments: followedTournaments.map(f => f.tournamentId),
        followedCourts: followedCourts.map(f => f.courtId),
        clubMemberships: clubMemberships.map(m => ({ clubId: m.clubId, status: m.status })),
        savedPosts: db.prepare('SELECT postId FROM saved_posts WHERE userId = ?').all(userId).map((s: any) => s.postId)
      });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/social/action`, (req, res) => {
    const { actionType, followerId, followingId, clubId, tournamentId, courtId, userId } = req.body;
    
    try {
      switch (actionType) {
        case 'follow_user':
          db.prepare('INSERT OR IGNORE INTO follows (followerId, followingId) VALUES (?, ?)').run(followerId, followingId);
          break;
        case 'unfollow_user':
          db.prepare('DELETE FROM follows WHERE followerId = ? AND followingId = ?').run(followerId, followingId);
          break;
        case 'follow_club':
          db.prepare('INSERT OR IGNORE INTO follow_clubs (userId, clubId) VALUES (?, ?)').run(userId, clubId);
          break;
        case 'unfollow_club':
          db.prepare('DELETE FROM follow_clubs WHERE userId = ? AND clubId = ?').run(userId, clubId);
          break;
        case 'follow_tournament':
          db.prepare('INSERT OR IGNORE INTO follow_tournaments (userId, tournamentId) VALUES (?, ?)').run(userId, tournamentId);
          break;
        case 'unfollow_tournament':
          db.prepare('DELETE FROM follow_tournaments WHERE userId = ? AND tournamentId = ?').run(userId, tournamentId);
          break;
        case 'follow_court':
          db.prepare('INSERT OR IGNORE INTO follow_courts (userId, courtId) VALUES (?, ?)').run(userId, courtId);
          break;
        case 'unfollow_court':
          db.prepare('DELETE FROM follow_courts WHERE userId = ? AND courtId = ?').run(userId, courtId);
          break;
        case 'request_club_membership':
          db.prepare('INSERT OR REPLACE INTO club_members (userId, clubId, status) VALUES (?, ?, ?)').run(userId, clubId, 'pending');
          break;
        case 'leave_club_membership':
          db.prepare('DELETE FROM club_members WHERE userId = ? AND clubId = ?').run(userId, clubId);
          break;
        default:
          return res.status(400).json({ error: "Invalid action type" });
      }
      res.json({ success: true });
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.patch(`${API_V1}/users/:id`, (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    
    // Safety check: remove empty spread or sensitive keys
    const keys = Object.keys(updates).filter(k => k !== 'id' && k !== 'password');
    if (keys.length === 0) return res.status(400).json({ error: "No fields to update" });

    const values = keys.map(k => {
      const val = updates[k];
      if (jsonFields.includes(k) || (val && typeof val === 'object')) {
        return JSON.stringify(val);
      }
      if (booleanFields.includes(k)) {
        return val ? 1 : 0;
      }
      return val;
    });
    const setClause = keys.map(k => `${k} = ?`).join(', ');
    
    db.prepare(`UPDATE users SET ${setClause} WHERE id = ?`).run(...values, id);
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
    res.json(adaptUser(user));
  });

  // ========== CHATS ==========
  app.get(`${API_V1}/chats/:userId`, (req, res) => {
    try {
      const chats = db.prepare('SELECT * FROM chats WHERE archived = 0').all() as any[];
      const userChats = chats.filter(c => JSON.parse(c.users).includes(req.params.userId));
      
      // Attach messages and metadata
      const userChatsWithMeta = userChats.map(c => {
        const messages = db.prepare('SELECT * FROM messages WHERE chatId = ? ORDER BY timestamp DESC LIMIT 50').all(c.id) as any[];
        const otherUserId = JSON.parse(c.users).find((uid: string) => uid !== req.params.userId);
        const otherUser = db.prepare('SELECT name, avatar FROM users WHERE id = ?').get(otherUserId) as any;
        
        return {
          ...c,
          name: otherUser?.name || "Grup",
          avatar: otherUser?.avatar || "🏟️",
          lastMsg: messages[0]?.text || "",
          time: messages[0]?.timestamp || "Şimdi",
          unread: messages.filter(m => m.senderId !== req.params.userId && m.isRead === 0).length,
          messages: messages.reverse()
        };
      });
      
      res.json(userChatsWithMeta);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.patch(`${API_V1}/chats/:id/archive`, (req, res) => {
    try {
      db.prepare('UPDATE chats SET archived = 1 WHERE id = ?').run(req.params.id);
      res.json({ success: true });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.delete(`${API_V1}/chats/:id`, (req, res) => {
    try {
      db.prepare('DELETE FROM messages WHERE chatId = ?').run(req.params.id);
      db.prepare('DELETE FROM chats WHERE id = ?').run(req.params.id);
      res.json({ success: true });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/chats`, (req, res) => {
    try {
      const { users } = req.body; // Array of user IDs
      const id = `chat_${Date.now()}`;
      db.prepare('INSERT INTO chats (id, users) VALUES (?, ?)').run(id, JSON.stringify(users));
      const newChat = db.prepare('SELECT * FROM chats WHERE id = ?').get(id);
      res.status(201).json(newChat);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/chats/:chatId/messages`, (req, res) => {
    try {
      const { senderId, text, action, type, audioFilter } = req.body;
      const chatId = req.params.chatId;
      const id = `m_${Date.now()}`;
      const timestamp = new Date().toISOString();
      
      db.prepare('INSERT INTO messages (id, chatId, senderId, text, timestamp) VALUES (?, ?, ?, ?, ?)')
        .run(id, chatId, senderId, text, timestamp);
      
      const chat = db.prepare('SELECT * FROM chats WHERE id = ?').get(chatId) as any;
      if (chat) {
        const uids = JSON.parse(chat.users);
        const message = { id, senderId, text, timestamp, isRead: 0, action, type, audioFilter };
        uids.forEach((uid: string) => {
          if (uid !== senderId) {
            io.to(uid).emit("new_message", { chatId, message });
          }
        });
        res.status(201).json(message);
      } else {
        res.status(404).json({ error: "Sohbet bulunamadı." });
      }
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== BOOKINGS ==========
  app.get(`${API_V1}/bookings`, (req, res) => {
    try {
      const bookings = db.prepare('SELECT * FROM bookings ORDER BY createdAt DESC').all();
      res.json(bookings.map((b: any) => ({ ...b, ...JSON.parse(b.bookingData) })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/bookings/user/:userId`, (req, res) => {
    try {
      const bookings = db.prepare('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC').all(req.params.userId);
      res.json(bookings.map((b: any) => ({ ...b, bookingData: JSON.parse(b.bookingData) })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/bookings`, (req, res) => {
    try {
      const { userId, courtId, bookingData } = req.body;
      const id = `b_${Date.now()}`;
      db.prepare('INSERT INTO bookings (id, userId, courtId, bookingData, status) VALUES (?, ?, ?, ?, ?)')
        .run(id, userId, courtId, JSON.stringify(bookingData), 'confirmed');
      res.status(201).json({ id, userId, courtId, bookingData, status: 'confirmed' });
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== LESSONS ==========
  app.get(`${API_V1}/lessons`, (req, res) => {
    try {
      const lessons = db.prepare('SELECT * FROM lessons').all();
      res.json(lessons);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/lessons`, (req, res) => {
    try {
      const { trainerId, studentId, courtId, startTime, endTime, price } = req.body;
      const id = `l_${Date.now()}`;
      db.prepare('INSERT INTO lessons (id, trainer_id, student_id, court_id, start_time, end_time, price, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(id, trainerId, studentId, courtId, startTime, endTime, price, 'PENDING');
      res.status(201).json({ id, trainerId, studentId, courtId, startTime, endTime, price, status: 'PENDING' });
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== TRAINERS ==========
  app.get(`${API_V1}/trainers`, (req, res) => {
    try {
      const trainers = db.prepare('SELECT * FROM trainers').all();
      res.json(trainers);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/trainers`, (req, res) => {
    try {
      const { userId, experienceYears, hourlyRate, specialties } = req.body;
      const id = `t_${Date.now()}`;
      db.prepare('INSERT INTO trainers (id, user_id, experience_years, hourly_rate, specialties) VALUES (?, ?, ?, ?, ?)').run(id, userId, experienceYears, hourlyRate, JSON.stringify(specialties));
      res.status(201).json({ id, userId, experienceYears, hourlyRate, specialties });
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== TRANSACTIONS ==========
  app.get(`${API_V1}/transactions/:userId`, (req, res) => {
    try {
      const txs = db.prepare('SELECT * FROM transactions WHERE user_id = ?').all(req.params.userId);
      res.json(txs);
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== PAYMENTS ==========
  app.post(`${API_V1}/payments/create-checkout-session`, async (req, res) => {
    const { amount, currency, userId } = req.body;
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: currency || 'try',
            product_data: { name: 'VtCoin Top-up' },
            unit_amount: amount,
          },
          quantity: 1,
        }],
        mode: 'payment',
        success_url: `${req.headers.origin}/payment/success`,
        cancel_url: `${req.headers.origin}/payment/cancel`,
        client_reference_id: userId,
      });
      res.json({ id: session.id, url: session.url });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  // ========== NOTIFICATIONS ==========
  app.get(`${API_V1}/notifications/:userId`, (req, res) => {
    try {
      const notes = db.prepare('SELECT * FROM notifications WHERE userId = ? ORDER BY createdAt DESC').all(req.params.userId);
      res.json(notes);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.patch(`${API_V1}/notifications/:id/read`, (req, res) => {
    try {
      db.prepare('UPDATE notifications SET isRead = 1 WHERE id = ?').run(req.params.id);
      res.json({ success: true });
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== OTHER DATA ==========
  app.get(`${API_V1}/courts`, (req, res) => {
    try {
      const courts = db.prepare('SELECT * FROM courts').all();
      if (courts.length === 0) {
        return res.json(COURTS);
      }
      res.json(courts);
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== TOURNAMENT MATCHES ==========
  app.post(`${API_V1}/tournaments/:tournamentId/matches`, async (req, res) => {
    const { tournamentId } = req.params;
    const { team1, team2, matchTime, courtId } = req.body;
    try {
      // Assuming tournament_matches table needs to be created in SQLite
      const id = `tm_${Date.now()}`;
      db.prepare('INSERT INTO tournament_matches (id, tournament_id, team1, team2, match_time, court_id) VALUES (?, ?, ?, ?, ?, ?)').run(id, tournamentId, team1, team2, matchTime, courtId);
      const match = db.prepare('SELECT * FROM tournament_matches WHERE id = ?').get(id);
      res.status(201).json(match);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/tournaments/:tournamentId/matches`, async (req, res) => {
    const { tournamentId } = req.params;
    try {
      const matches = db.prepare('SELECT * FROM tournament_matches WHERE tournament_id = ? ORDER BY match_time ASC').all(tournamentId);
      res.json(matches);
    } catch (e: any) {
      handleError(e, res);
    }
  });
  app.post(`${API_V1}/clubs/:clubId/messages`, async (req, res) => {
    const { userId, content } = req.body;
    const { clubId } = req.params;
    try {
      const id = `cm_${Date.now()}`;
      db.prepare('INSERT INTO club_messages (id, club_id, user_id, text) VALUES (?, ?, ?, ?)').run(id, clubId, userId, content);
      const message = db.prepare('SELECT * FROM club_messages WHERE id = ?').get(id);
      res.status(201).json(message);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/clubs/:clubId/messages`, async (req, res) => {
    const { clubId } = req.params;
    try {
      const messages = db.prepare('SELECT * FROM club_messages WHERE club_id = ? ORDER BY timestamp ASC').all(clubId);
      res.json(messages);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/matches/:id/score`, (req, res) => {
    const { teamA_score, teamB_score, minute, status } = req.body;
    const matchId = req.params.id;

    try {
      db.prepare('UPDATE matches SET teamA_score = ?, teamB_score = ?, minute = ?, status = ? WHERE id = ?')
        .run(teamA_score, teamB_score, minute, status, matchId);
      
      const updatedMatch = db.prepare('SELECT * FROM matches WHERE id = ?').get(matchId) as any;
      
      // Emit the score update to users subscribed to this match
      io.to(`match_${matchId}`).emit("score_update", {
        matchId,
        teamA_score,
        teamB_score,
        minute,
        status
      });

      res.json(updatedMatch);
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/matches`, (req, res) => {
    try {
      const matches = db.prepare('SELECT * FROM matches').all() as any[];
      res.json(matches.map(m => ({
        id: m.id,
        sport: m.sport,
        teamA: { name: m.teamA_name, logo: m.teamA_logo, score: m.teamA_score },
        teamB: { name: m.teamB_name, logo: m.teamB_logo, score: m.teamB_score },
        status: m.status,
        minute: m.minute,
        timestamp: m.timestamp,
        city: m.city,
        latitude: m.latitude,
        longitude: m.longitude
      })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/matches/city/:city`, (req, res) => {
    try {
      const city = req.params.city;
      const matches = db.prepare('SELECT * FROM matches WHERE city = ?').all(city) as any[];
      res.json(matches.map(m => ({
        id: m.id,
        sport: m.sport,
        teamA: { name: m.teamA_name, logo: m.teamA_logo, score: m.teamA_score },
        teamB: { name: m.teamB_name, logo: m.teamB_logo, score: m.teamB_score },
        status: m.status,
        minute: m.minute,
        timestamp: m.timestamp,
        city: m.city,
        latitude: m.latitude,
        longitude: m.longitude
      })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/tournaments`, (req, res) => {
    try {
      const tournaments = db.prepare('SELECT * FROM tournaments').all() as any[];
      tournaments.forEach(t => {
        t.teams = JSON.parse(t.teams || '[]');
        t.matches = JSON.parse(t.matches || '[]');
      });
      res.json(tournaments);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/tournaments/:id`, (req, res) => {
    try {
      const tournament = db.prepare('SELECT * FROM tournaments WHERE id = ?').get(req.params.id) as any;
      if (!tournament) return res.status(404).json({ error: 'Tournament not found' });
      
      tournament.teams = JSON.parse(tournament.teams || '[]');
      tournament.matches = JSON.parse(tournament.matches || '[]');
      
      res.json(tournament);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.put(`${API_V1}/tournaments/:id`, express.json(), (req, res) => {
    try {
      const { teams, matches, status } = req.body;
      const stmt = db.prepare(`
        UPDATE tournaments 
        SET teams = ?, matches = ?, status = ?
        WHERE id = ?
      `);
      stmt.run(JSON.stringify(teams), JSON.stringify(matches), status, req.params.id);
      res.json({ success: true });
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== MATCH COMMENTS ==========
  app.get(`${API_V1}/matches/:matchId/comments`, (req, res) => {
    try {
      const { matchId } = req.params;
      const comments = db.prepare(`
        SELECT mc.*, u.name, u.username, u.avatar
        FROM match_comments mc
        JOIN users u ON mc.userId = u.id
        WHERE mc.matchId = ?
        ORDER BY mc.createdAt DESC
      `).all(matchId) as any[];
      
      res.json(comments.map(c => ({
        id: c.id,
        matchId: c.matchId,
        content: c.content,
        createdAt: c.createdAt,
        user: {
          id: c.userId,
          name: c.name,
          username: c.username,
          avatar: c.avatar
        }
      })));
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/matches/:matchId/comments`, (req, res) => {
    const { matchId } = req.params;
    const { userId, content } = req.body;
    const id = `mc_${Date.now()}`;
    
    try {
      db.prepare('INSERT INTO match_comments (id, matchId, userId, content) VALUES (?, ?, ?, ?)').run(id, matchId, userId, content);
      
      const comment = db.prepare(`
        SELECT mc.*, u.name, u.username, u.avatar
        FROM match_comments mc
        JOIN users u ON mc.userId = u.id
        WHERE mc.id = ?
      `).get(id) as any;
      
      res.json({
        id: comment.id,
        matchId: comment.matchId,
        content: comment.content,
        createdAt: comment.createdAt,
        user: {
          id: comment.userId,
          name: comment.name,
          username: comment.username,
          avatar: comment.avatar
        }
      });
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.delete(`${API_V1}/matches/comments/:id`, (req, res) => {
    try {
      const { id } = req.params;
      const { userId } = req.query;
      
      const comment = db.prepare('SELECT userId FROM match_comments WHERE id = ?').get(id) as any;
      if (!comment) return res.status(404).json({ error: "Yorum bulunamadı." });
      if (comment.userId !== userId) return res.status(403).json({ error: "Yetkisiz işlem." });
      
      db.prepare('DELETE FROM match_comments WHERE id = ?').run(id);
      res.json({ success: true });
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== TEAMS & CLUBS ==========
  app.get(`${API_V1}/clubs`, (req, res) => {
    try {
      const clubs = db.prepare('SELECT * FROM clubs').all();
      res.json(clubs);
    } catch (e) {
      handleError(e, res);
    }
  });

  app.get(`${API_V1}/clubs/:id`, (req, res) => {
    try {
      const club = db.prepare('SELECT * FROM clubs WHERE id = ?').get(req.params.id);
      if (!club) return res.status(404).json({ error: "Kulüp bulunamadı." });
      res.json(club);
    } catch (e) {
      handleError(e, res);
    }
  });

  // ========== TEAMMATES ==========
  app.get(`${API_V1}/teammates`, (req, res) => {
    try {
      const { branch, role, level } = req.query;
      
      let query = 'SELECT * FROM users WHERE 1=1';
      const params: any[] = [];
      
      if (branch && branch !== 'All') {
        query += ' AND (branch = ? OR preferredSport = ?)';
        params.push(branch, branch);
      }
      
      if (role && role !== '') {
        query += ' AND sportRole = ?';
        params.push(role);
      }
      
      if (level && level !== 'All') {
        query += ' AND level = ?';
        params.push(level);
      }
      
      const results = db.prepare(query).all(...params);
      res.json(results.map(u => adaptUser(u)));
    } catch (e: any) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/teammates/:receiverId/request`, (req, res) => {
    try {
      const { senderId, type } = req.query;
      const receiverId = req.params.receiverId;
      
      // Simulate sending a notification
      const id = `n_${Date.now()}`;
      db.prepare('INSERT INTO notifications (id, userId, type, message) VALUES (?, ?, ?, ?)')
        .run(id, receiverId, 'teammate_request', `Sana bir ${type === 'INVITE' ? 'davet' : 'gruba ekleme isteği'} gönderildi.`);
        
      res.json({ success: true });
    } catch (e) {
      handleError(e, res);
    }
  });

  app.post(`${API_V1}/tournaments/:tournamentId/register`, (req, res) => {
    try {
      const { tournamentId } = req.params;
      const { userId } = req.body;
      db.prepare('INSERT OR IGNORE INTO follow_tournaments (userId, tournamentId) VALUES (?, ?)').run(userId, tournamentId);
      res.json({ success: true, message: "Turnuvaya başarıyla katıldınız." });
    } catch (e) {
      handleError(e, res);
    }
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (req, res) => res.sendFile(path.join(distPath, "index.html")));
    }
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 SQL Backend running on http://localhost:${PORT}`);
  });
}

startServer();

