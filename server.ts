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
import { DEMO_POSTS, DEMO_USERS, DEMO_COURTS, DEMO_MATCHS, DEMO_TOURNAMENTS } from './src/constants/demoData';

// API ROUTES
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/courts', (req, res) => res.json(DEMO_COURTS));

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
