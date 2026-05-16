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
import { Pool } from 'pg';
import Database from 'better-sqlite3';

// Initialize Database
const db = new Database('vitaplatz.db');
if (!db) {
  console.error("Critical: Could not initialize database!");
  process.exit(1);
}

// Initialize PostgreSQL Pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/vitaplatz',
});

// Initialize PostgreSQL Tables
pool.query(`
  CREATE TABLE IF NOT EXISTS club_messages (
    id SERIAL PRIMARY KEY,
    club_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    text TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS tournament_matches (
    id SERIAL PRIMARY KEY,
    tournament_id TEXT NOT NULL,
    team1 TEXT NOT NULL,
    team2 TEXT NOT NULL,
    match_time TIMESTAMP,
    court_id TEXT,
    status TEXT DEFAULT 'scheduled'
  );
`).then(() => console.log("PostgreSQL schema initialized")).catch(console.error);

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
    maxPlayers INTEGER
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
    image TEXT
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
`);

// Migration for existing databases
const tables = {
  users: ['branch', 'level', 'rank', 'streak', 'isVerified', 'hasStory', 'isLive', 'sportRole', 'preferredSport', 'accountRole', 'extraDetails', 'trustScore', 'lookingForMates', 'mateGroups', 'healthData'],
  posts: ['type', 'visibility', 'views', 'story_shares', 'saves'],
  matches: ['city', 'latitude', 'longitude']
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

// Pre-populate if empty
const stmt = db.prepare('SELECT count(*) as count FROM users');
const userCount = stmt ? (stmt.get() as { count: number }) : { count: 0 };
  if (userCount.count === 0) {
  // Import mock data to seed
  import("./src/constants/appData").then(({ USERS, POSTS, CLUBS, COURTS, MATCHS, TOURNAMENTS }) => {
    const insertUser = db.prepare(`
      INSERT INTO users (id, name, username, email, phoneNumber, password, avatar, role, membershipTier, VtCoinBalance, xp, branch, level, rank, streak, isVerified, hasStory, isLive, sportRole, extraDetails, trustScore, lookingForMates, mateGroups)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    USERS.forEach((u: any) => {
      try {
        insertUser.run(
          u.id, 
          u.name, 
          u.username, 
          u.email, 
          u.phoneNumber || '', 
          u.password || 'password123', 
          u.avatar, 
          u.role, 
          u.membershipTier, 
          u.VtCoinBalance || 0, 
          u.xp || 0,
          u.branch || '',
          u.level || '',
          u.rank || '',
          u.streak || 0,
          u.isVerified ? 1 : 0,
          u.hasStory ? 1 : 0,
          u.isLive ? 1 : 0,
          u.sportRole || '',
          JSON.stringify(u.extraDetails || {}),
          JSON.stringify(u.trustScore || {}),
          JSON.stringify(u.lookingForMates || []),
          JSON.stringify(u.mateGroups || [])
        );
      } catch (e) {
        console.error("Error seeding user:", u.username, e);
      }
    });

    const insertPost = db.prepare(`
      INSERT INTO posts (id, authorId, content, media, mediaType, type, visibility, likes, comments, shares, views, timestamp)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    POSTS.forEach((p: any) => {
      try {
        insertPost.run(
          p.id, 
          p.authorId, 
          p.content, 
          p.media || '', 
          p.mediaType || 'image', 
          p.type || 'post',
          p.visibility || 'public',
          p.likes || 0, 
          p.comments || 0, 
          p.shares || 0, 
          p.views || 0,
          p.timestamp
        );
      } catch (e) {
        console.error("Error seeding post:", p.id, e);
      }
    });

    const insertClub = db.prepare(`
      INSERT INTO clubs (id, name, branch, logo, members, wins, points, xp, bio, isVerified, chemistryScore)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    CLUBS.forEach((c: any) => {
      try {
        insertClub.run(c.id, c.name, c.branch, c.logo, c.members, c.wins, c.points, c.xp, c.bio, c.isVerified ? 1 : 0, c.chemistryScore);
      } catch (e) {}
    });

    const insertCourt = db.prepare(`
      INSERT INTO courts (id, name, location, lat, lng, price, currency, rating, image, occupancy, sport, description, maxPlayers)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    COURTS.forEach((c: any) => {
      try {
        insertCourt.run(c.id, c.name, c.location, c.lat, c.lng, c.price, c.currency, c.rating, c.image, c.occupancy, c.sport, c.description, c.maxPlayers);
      } catch (e) {}
    });

    const insertMatch = db.prepare(`
      INSERT INTO matches (id, sport, teamA_name, teamA_logo, teamA_score, teamB_name, teamB_logo, teamB_score, status, minute, timestamp, city, latitude, longitude)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    MATCHS.forEach((m: any) => {
      try {
        insertMatch.run(m.id, m.sport, m.teamA.name, m.teamA.logo, m.teamA.score, m.teamB.name, m.teamB.logo, m.teamB.score, m.status, m.minute, m.timestamp, m.city || '', m.latitude || 0, m.longitude || 0);
      } catch (e) {}
    });

    const insertTournament = db.prepare(`
      INSERT INTO tournaments (id, name, sport, status, image)
      VALUES (?, ?, ?, ?, ?)
    `);

    TOURNAMENTS.forEach((t: any) => {
      try {
        insertTournament.run(t.id, t.name, t.sport, t.status, t.image);
      } catch (e) {}
    });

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

  });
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
  });

  app.use(cors());
  app.use('/api/v1/payments/webhook', express.raw({ type: 'application/json' }));
  app.use(express.json());

  const API_V1 = "/api/v1";

  // ========== POSTS ==========
  app.get(`${API_V1}/posts/feed`, (req, res) => {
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
  });

  app.get(`${API_V1}/posts/stories`, (req, res) => {
    // Fetch active stories (we could filter by expiresAt if we had it, for now just type='story' in last 24 hours conceptually, we'll just filter by type='story' for simplicity or add timestamp check)
    // using timestamp since we didn't add expiresAt to SQLite schema initially
    const yesterday = new Date();
    yesterday.setHours(yesterday.getHours() - 24);
    const posts = db.prepare(`SELECT * FROM posts WHERE type = 'story' AND timestamp > ? ORDER BY timestamp ASC`).all(yesterday.toISOString()) as any[];
    posts.forEach(p => attachPostMetrics(p));
    res.json(posts);
  });

  app.get(`${API_V1}/posts`, (req, res) => {
    const posts = db.prepare('SELECT * FROM posts ORDER BY timestamp DESC LIMIT 50').all() as any[];
    posts.forEach(p => attachPostMetrics(p));
    res.json({
      content: posts,
      totalElements: posts.length,
      totalPages: 1,
      size: 50,
      number: 0
    });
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
    const comments = db.prepare('SELECT * FROM post_comments WHERE post_id = ? ORDER BY created_at ASC').all(req.params.postId);
    res.json(comments);
  });

  app.post(`${API_V1}/posts/:postId/comments`, (req, res) => {
    const { userId, content } = req.body;
    const postId = req.params.postId;
    const id = `c_${Date.now()}`;
    db.prepare('INSERT INTO post_comments (id, post_id, user_id, content) VALUES (?, ?, ?, ?)').run(id, postId, userId, content);
    
    // Increment comment count in posts table
    db.prepare('UPDATE posts SET comments = comments + 1 WHERE id = ?').run(postId);
    
    const comment = db.prepare('SELECT * FROM post_comments WHERE id = ?').get(id);
    res.status(201).json(comment);
  });

  app.post(`${API_V1}/posts`, (req, res) => {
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
  });

  app.post(`${API_V1}/posts/:id/like`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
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
      res.status(500).json({ error: e.message });
    }
  });

  app.post(`${API_V1}/posts/:id/save`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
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
      res.status(500).json({ error: e.message });
    }
  });

  app.post(`${API_V1}/posts/:id/repost`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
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
      res.status(500).json({ error: e.message });
    }
  });

  app.post(`${API_V1}/posts/:id/share-story`, (req, res) => {
    const { userId } = req.body;
    const postId = req.params.id;
    
    try {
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
      res.status(500).json({ error: e.message });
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
    const users = db.prepare('SELECT * FROM users').all();
    res.json(users.map(u => adaptUser(u)));
  });

  app.get(`${API_V1}/users/:id`, (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id) as any;
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(adaptUser(user));
  });

  app.post(`${API_V1}/auth/login`, async (req, res) => {
    const { identifier, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ? OR username = ?').get(identifier, identifier) as any;
    
    if (!user) return res.status(401).json({ error: "Geçersiz şifre veya kullanıcı adı." });

    const isMatch = (password === user.password) || (user.password.startsWith('$') && await bcrypt.compare(password, user.password));
    if (!isMatch) return res.status(401).json({ error: "Geçersiz şifre veya kullanıcı adı." });

    res.json({ token: "jwt_" + Date.now(), user: adaptUser(user) });
  });

  app.post(`${API_V1}/auth/register`, async (req, res) => {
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
  });

  app.post(`${API_V1}/auth/check-username`, (req, res) => {
    const { username } = req.body;
    const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    res.json({ available: !user });
  });

  app.get(`${API_V1}/auth/:provider/url`, (req, res) => {
    const provider = req.params.provider;
    const redirectUri = req.query.redirect_uri;
    
    if (process.env.USE_MOCK_OAUTH === 'true') {
      res.json({ url: `${req.protocol}://${req.get('host')}/auth/mock/${provider}?redirect_uri=${encodeURIComponent(redirectUri as string)}` });
    } else {
      // In a real app, this would use a real provider URL
      res.json({ url: `https://api.example.com/oauth/${provider}?redirect_uri=${encodeURIComponent(redirectUri as string)}` });
    }
  });

  app.get('/auth/mock/:provider', (req, res) => {
    const provider = req.params.provider;
    const redirectUri = req.query.redirect_uri as string;

    res.send(`
      <!DOCTYPE html>
      <html>
        <body>
          <h2>Simulate ${provider} Login</h2>
          <button id="login">Login with ${provider}</button>
          <script>
            document.getElementById('login').onclick = () => {
              // Simulate auth success
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', code: 'mock_code_123' }, '*');
              window.close();
            };
          </script>
        </body>
      </html>
    `);
  });

  app.post(`${API_V1}/auth/oauth-callback`, async (req, res) => {
    const { provider, code } = req.body;
    
    // In a real app, you would exchange the auth code with the provider (Google, TikTok, Instagram)
    // for an access token, then fetch user profile data.
    // For this simulation/preview environment, we parse mock info from the provider.
    
    // Simulated profile from code
    const simulatedEmail = `mock_${provider}@example.com`;
    const simulatedName = `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`;
    const simulatedUsername = `${provider}_user_${Date.now().toString().slice(-4)}`;
    const avatar = `https://i.pravatar.cc/150?u=${simulatedEmail}`;

    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(simulatedEmail) as any;
    
    if (!user) {
      // Register new user automatically (fast registration algorithm)
      const id = `u_${Date.now()}`;
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('oauth_dummy_password', salt);
      
      db.prepare(`
        INSERT INTO users (id, name, username, email, phoneNumber, password, avatar, role, membershipTier)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(id, simulatedName, simulatedUsername, simulatedEmail, null, hashedPassword, avatar, 'Athlete', 'Standart');

      user = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as any;
    }

    res.json({ token: "jwt_oauth_" + Date.now(), user: adaptUser(user) });
  });

  app.post(`${API_V1}/auth/reset-password`, (req, res) => {
    const { identifier } = req.body;
    const user = db.prepare('SELECT id FROM users WHERE email = ? OR username = ?').get(identifier, identifier);
    if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı." });
    res.json({ success: true, message: "Şifre sıfırlama bağlantısı gönderildi (Simüle edildi)." });
  });

  // ========== FOLLOW REQUESTS ==========
  app.get(`${API_V1}/users/:id/follow-requests`, (req, res) => {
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
  });

  app.get(`${API_V1}/users/:id/sent-requests`, (req, res) => {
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
      res.status(500).json({ error: e.message });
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
  });

  app.patch(`${API_V1}/chats/:id/archive`, (req, res) => {
    db.prepare('UPDATE chats SET archived = 1 WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  });

  app.delete(`${API_V1}/chats/:id`, (req, res) => {
    db.prepare('DELETE FROM messages WHERE chatId = ?').run(req.params.id);
    db.prepare('DELETE FROM chats WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  });

  app.post(`${API_V1}/chats`, (req, res) => {
    const { users } = req.body; // Array of user IDs
    const id = `chat_${Date.now()}`;
    db.prepare('INSERT INTO chats (id, users) VALUES (?, ?)').run(id, JSON.stringify(users));
    const newChat = db.prepare('SELECT * FROM chats WHERE id = ?').get(id);
    res.status(201).json(newChat);
  });

  app.post(`${API_V1}/chats/:chatId/messages`, (req, res) => {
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
      res.status(404).json({ error: "Chat not found" });
    }
  });

  // ========== BOOKINGS ==========
  app.get(`${API_V1}/bookings`, (req, res) => {
    const bookings = db.prepare('SELECT * FROM bookings ORDER BY createdAt DESC').all();
    res.json(bookings.map((b: any) => ({ ...b, ...JSON.parse(b.bookingData) })));
  });

  app.get(`${API_V1}/bookings/user/:userId`, (req, res) => {
    const bookings = db.prepare('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC').all(req.params.userId);
    res.json(bookings.map((b: any) => ({ ...b, bookingData: JSON.parse(b.bookingData) })));
  });

  app.post(`${API_V1}/bookings`, (req, res) => {
    const { userId, courtId, bookingData } = req.body;
    const id = `b_${Date.now()}`;
    db.prepare('INSERT INTO bookings (id, userId, courtId, bookingData, status) VALUES (?, ?, ?, ?, ?)')
      .run(id, userId, courtId, JSON.stringify(bookingData), 'confirmed');
    res.status(201).json({ id, userId, courtId, bookingData, status: 'confirmed' });
  });

  // ========== LESSONS ==========
  app.get(`${API_V1}/lessons`, (req, res) => {
    const lessons = db.prepare('SELECT * FROM lessons').all();
    res.json(lessons);
  });

  app.post(`${API_V1}/lessons`, (req, res) => {
    const { trainerId, studentId, courtId, startTime, endTime, price } = req.body;
    const id = `l_${Date.now()}`;
    db.prepare('INSERT INTO lessons (id, trainer_id, student_id, court_id, start_time, end_time, price, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(id, trainerId, studentId, courtId, startTime, endTime, price, 'PENDING');
    res.status(201).json({ id, trainerId, studentId, courtId, startTime, endTime, price, status: 'PENDING' });
  });

  // ========== TRAINERS ==========
  app.get(`${API_V1}/trainers`, (req, res) => {
    const trainers = db.prepare('SELECT * FROM trainers').all();
    res.json(trainers);
  });

  app.post(`${API_V1}/trainers`, (req, res) => {
    const { userId, experienceYears, hourlyRate, specialties } = req.body;
    const id = `t_${Date.now()}`;
    db.prepare('INSERT INTO trainers (id, user_id, experience_years, hourly_rate, specialties) VALUES (?, ?, ?, ?, ?)').run(id, userId, experienceYears, hourlyRate, JSON.stringify(specialties));
    res.status(201).json({ id, userId, experienceYears, hourlyRate, specialties });
  });

  // ========== TRANSACTIONS ==========
  app.get(`${API_V1}/transactions/:userId`, (req, res) => {
    const txs = db.prepare('SELECT * FROM transactions WHERE user_id = ?').all(req.params.userId);
    res.json(txs);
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
    const notes = db.prepare('SELECT * FROM notifications WHERE userId = ? ORDER BY createdAt DESC').all(req.params.userId);
    res.json(notes);
  });

  app.patch(`${API_V1}/notifications/:id/read`, (req, res) => {
    db.prepare('UPDATE notifications SET isRead = 1 WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  });

  // ========== OTHER DATA ==========
  app.get(`${API_V1}/courts`, (req, res) => {
    const courts = db.prepare('SELECT * FROM courts').all();
    res.json(courts);
  });

  // ========== TOURNAMENT MATCHES ==========
  app.post(`${API_V1}/tournaments/:tournamentId/matches`, async (req, res) => {
    const { tournamentId } = req.params;
    const { team1, team2, matchTime, courtId } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO tournament_matches (tournament_id, team1, team2, match_time, court_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [tournamentId, team1, team2, matchTime, courtId]
      );
      res.status(201).json(result.rows[0]);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.get(`${API_V1}/tournaments/:tournamentId/matches`, async (req, res) => {
    const { tournamentId } = req.params;
    try {
      const result = await pool.query(
        'SELECT * FROM tournament_matches WHERE tournament_id = $1 ORDER BY match_time ASC',
        [tournamentId]
      );
      res.json(result.rows);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });
  app.post(`${API_V1}/clubs/:clubId/messages`, async (req, res) => {
    const { userId, content } = req.body;
    const { clubId } = req.params;
    try {
      const result = await pool.query(
        'INSERT INTO club_messages (club_id, user_id, text) VALUES ($1, $2, $3) RETURNING *',
        [clubId, userId, content]
      );
      res.status(201).json(result.rows[0]);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.get(`${API_V1}/clubs/:clubId/messages`, async (req, res) => {
    const { clubId } = req.params;
    try {
      const result = await pool.query(
        'SELECT * FROM club_messages WHERE club_id = $1 ORDER BY timestamp ASC',
        [clubId]
      );
      res.json(result.rows);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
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
      res.status(500).json({ error: e.message });
    }
  });

  app.get(`${API_V1}/matches`, (req, res) => {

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
  });

  app.get(`${API_V1}/matches/city/:city`, (req, res) => {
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
  });

  app.get(`${API_V1}/tournaments`, (req, res) => {
    const tournaments = db.prepare('SELECT * FROM tournaments').all();
    res.json(tournaments);
  });

  // ========== MATCH COMMENTS ==========
  app.get(`${API_V1}/matches/:matchId/comments`, (req, res) => {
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
      res.status(500).json({ error: e.message });
    }
  });

  app.delete(`${API_V1}/matches/comments/:id`, (req, res) => {
    const { id } = req.params;
    const { userId } = req.query;
    
    const comment = db.prepare('SELECT userId FROM match_comments WHERE id = ?').get(id) as any;
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    if (comment.userId !== userId) return res.status(403).json({ error: "Unauthorized" });
    
    db.prepare('DELETE FROM match_comments WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // ========== TEAMMATES ==========
  app.get(`${API_V1}/teammates`, (req, res) => {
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
    
    try {
      const results = db.prepare(query).all(...params);
      res.json(results.map(u => adaptUser(u)));
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post(`${API_V1}/teammates/:receiverId/request`, (req, res) => {
    const { senderId, type } = req.query;
    const receiverId = req.params.receiverId;
    
    // Simulate sending a notification
    const id = `n_${Date.now()}`;
    db.prepare('INSERT INTO notifications (id, userId, type, message) VALUES (?, ?, ?, ?)')
      .run(id, receiverId, 'teammate_request', `Sana bir ${type === 'INVITE' ? 'davet' : 'gruba ekleme isteği'} gönderildi.`);
      
    res.json({ success: true });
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
