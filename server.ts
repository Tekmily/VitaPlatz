// © Yusuf Tekmil - All Rights Reserved
import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import { adminDb } from './server/firebaseAdmin';
import { SeedService } from './server/services/seedService';
import { USERS, POSTS, COURTS, MATCHS, TOURNAMENTS, CLUBS, CONFIGURATIONS } from './src/constants/appData';

// --- CONFIGURATION ---
const PORT = 3000;
console.log("Starting server process...");

const app = express();

// Security Headers
app.use(helmet({ 
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
})); 
app.use(cors({ origin: '*' }));
app.use(express.json());

// API ROUTES
const asyncHandler = (fn: (req: express.Request, res: express.Response, next: express.NextFunction) => Promise<any>) => 
  (req: express.Request, res: express.Response, next: express.NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(err => {
      console.error(`API Error on ${req.path}:`, err);
      res.status(500).json({ error: (err as Error).message });
    });
  };

app.get('/api/health', asyncHandler(async (req, res) => {
  try {
    const dbInstance = adminDb;
    const testSnapshot = await dbInstance.collection('users').limit(1).get();
    res.json({ 
      status: 'ok', 
      firestore: 'connected',
      databaseId: dbInstance.databaseId,
      userCount: testSnapshot.size,
      timestamp: new Date() 
    });
  } catch (err: any) {
    console.error("Health check error:", err);
    // If it's a permission error, it might be the named database. 
    // In server.ts we just report it, but we could try a fallback here for diagnostic
    if (err.message.includes('NOT_FOUND') || err.message.includes('PERMISSION_DENIED')) {
       return res.status(500).json({
          status: 'error',
          error: err.message,
          suggestion: 'Check if the named database exists and service account has access.'
       });
    }
    res.status(500).json({ 
      status: 'error', 
      firestore: 'disconnected', 
      error: (err as Error).message 
    });
  }
}));

app.get('/api/debug/collections', asyncHandler(async (req, res) => {
  try {
    const collections = await adminDb.listCollections();
    res.json({ collections: collections.map(c => c.id) });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}));

// Real Entity Routes (with Fallback to in-memory data for AI Studio environment)
let lastFirestoreError: any = null;

app.get('/api/users', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('users').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    lastFirestoreError = { message: (err as Error).message, stack: (err as Error).stack };
    res.json(USERS);
  }
}));

app.get('/api/last-error', (req, res) => {
  res.json({ error: lastFirestoreError });
});

app.get('/api/courts', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('courts').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    res.json(COURTS);
  }
}));

app.get('/api/matches', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('matches').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    res.json(MATCHS);
  }
}));

app.get('/api/posts', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('posts').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    res.json(POSTS);
  }
}));

app.get('/api/clubs', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('clubs').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    res.json(CLUBS);
  }
}));

app.get('/api/tournaments', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('tournaments').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    res.json(TOURNAMENTS);
  }
}));

app.get('/api/config', asyncHandler(async (req, res) => {
  try {
    const snapshot = await adminDb.collection('configurations').get();
    res.json(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (err) {
    res.json(CONFIGURATIONS);
  }
}));

// API 404 Handler - MUST be before Vite middleware
app.all('/api/*', (req, res) => {
  console.warn(`[404] API route not found: ${req.method} ${req.path}`);
  res.status(404).json({ error: `API route ${req.path} not found` });
});

// Handle unhandled rejections globally to prevent crashes
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

// --- VITE MIDDLEWARE ---
async function startServer() {
  console.log("Starting server with process.env.NODE_ENV:", process.env.NODE_ENV);
  
  // Seed Database in background
  SeedService.seedIfNeeded().catch(err => console.error("Initial seed error:", err));

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`© Yusuf Tekmil - Real Backend Server Ready on http://0.0.0.0:${PORT}`);
  }).on('error', (err) => {
    console.error("Server bind error:", err);
  });
}

startServer();

