// © Yusuf Tekmil - All Rights Reserved
import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';

// --- CONFIGURATION ---
const PORT = 3000;
console.log("Starting server process...");

const app = express();

// Security Headers
app.use(helmet({ contentSecurityPolicy: false })); // Disable CSP to allow iframe usage
app.use(cors({ origin: '*' }));
app.use(express.json());

// --- MOCKED DATABASE ---
import { DEMO_POSTS, DEMO_USERS, DEMO_COURTS, DEMO_MATCHS, DEMO_TOURNAMENTS, DEMO_CLUBS } from '../../frontend/constants/demoData';

// API ROUTES
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/courts', (req, res) => res.json({ data: DEMO_COURTS }));
app.get('/api/v1/courts', (req, res) => res.json({ data: DEMO_COURTS }));
app.get('/api/v1/matches', (req, res) => res.json({ data: DEMO_MATCHS }));
app.get('/api/v1/tournaments', (req, res) => res.json({ data: DEMO_TOURNAMENTS }));
app.get('/api/v1/clubs', (req, res) => res.json({ data: DEMO_CLUBS }));
app.get('/api/v1/feed', (req, res) => res.json({ data: DEMO_POSTS }));
app.get('/api/v1/reels', (req, res) => res.json({ data: [] }));
app.get('/api/v1/map/config', (req, res) => res.json({ data: {} }));
app.get('/api/v1/map/fields', (req, res) => res.json({ data: [] }));
app.get('/api/v1/users', (req, res) => res.json({ data: DEMO_USERS }));
app.post('/api/v1/social/action', (req, res) => res.json({ success: true }));
app.get('/api/v1/notifications', (req, res) => res.json({ data: [] }));
app.get('/api/v1/chats', (req, res) => res.json({ data: [] }));
app.get('/api/v1/license', (req, res) => res.json({ data: { status: 'active' } }));
app.get('/api/v1/media/videos', (req, res) => res.json({ data: [] }));
app.get('/api/v1/media/images', (req, res) => res.json({ data: [] }));
app.post('/api/v1/auth/register', (req, res) => {
    res.json({ data: { token: 'mock-token', user: req.body } });
});
app.post('/api/v1/auth/reset-password', (req, res) => {
    res.json({ success: true });
});
app.post('/api/v1/auth/login', (req, res) => {
    const { identifier } = req.body;
    const user = DEMO_USERS.find(u => u.username === identifier || u.email === identifier);
    if (user) {
        res.json({ data: { token: 'mock-token', user: user } });
    } else {
        res.status(401).json({ error: { message: 'Authentication failed' } });
    }
});

// --- VITE MIDDLEWARE ---
async function startServer() {
  console.log("Starting Vite middleware...");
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
    console.log(`© Yusuf Tekmil - Backend Server Ready on http://0.0.0.0:${PORT}`);
  }).on('error', (err) => {
    console.error("Server bind error:", err);
  });
}

startServer();
