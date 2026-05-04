// Java Spring Boot Mock for Node.js Preview Environment
// This mimics the Java/PostgreSQL backend for preview purposes, as Java cannot run in this shell.
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import cors from "cors";
import crypto from "crypto";
import bcrypt from "bcryptjs";

// Import mock data to simulate DB
import { USERS, POSTS, COURTS, MATCHS, TOURNAMENTS, CLUBS } from "./src/constants/appData";

// --- SECURITY UTILS (MOCKING DATABASE ENCRYPTION) ---
// In a real env, ENCRYPTION_KEY should be in .env and be 32 bytes (256-bit)
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "12345678901234567890123456789012"; // 32 chars
const IV_LENGTH = 16; 

function encrypt(text: string) {
  let iv = crypto.randomBytes(IV_LENGTH);
  let cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(text: string) {
  let textParts = text.split(':');
  let iv = Buffer.from(textParts.shift()!, 'hex');
  let encryptedText = Buffer.from(textParts.join(':'), 'hex');
  let decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}
// --- END SECURITY UTILS ---

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes (aligned with Spring Boot Controller paths)
  const API_V1 = "/api/v1";

  let MOCK_POSTS = [...POSTS];

  app.get(`${API_V1}/health`, (req, res) => {
    res.json({ status: "ok", engine: "Java Mock" });
  });

  // ========== POSTS (Feed & Timeline) ==========
  app.get(`${API_V1}/posts`, (req, res) => {
    // Spring Data Page structure
    res.json({
      content: MOCK_POSTS,
      totalElements: MOCK_POSTS.length,
      totalPages: 1,
      size: 50,
      number: 0
    });
  });

  app.post(`${API_V1}/posts`, (req, res) => {
    const newPost = { ...req.body, id: `p-${Date.now()}`, createdAt: new Date().toISOString(), likes: 0 };
    MOCK_POSTS.unshift(newPost);
    res.status(201).json(newPost);
  });

  app.post(`${API_V1}/posts/:id/like`, (req, res) => {
    const post = MOCK_POSTS.find(p => p.id === req.params.id);
    if(post) {
      post.likes = (post.likes || 0) + 1;
      return res.json(post);
    }
    res.status(404).json({error: "Not found"});
  });

  // ========== USERS & AUTH ==========
  app.get(`${API_V1}/users`, (req, res) => {
    res.json(USERS);
  });

  app.post(`${API_V1}/auth/login`, async (req, res) => {
    const { identifier, password } = req.body;
    // Find user
    const user: any = USERS.find(u => u.email === identifier || u.username === identifier);
    
    if (!user) {
      return res.status(401).json({ error: "Geçersiz şifre veya kullanıcı adı." });
    }

    if (user.password) {
      // If we have stored proper hashed password (new users)
      const isMatch = await bcrypt.compare(password || "", user.password);
      if (!isMatch && password !== user.password) {
        // We also check plain text password for old mock data
        return res.status(401).json({ error: "Geçersiz şifre veya kullanıcı adı." });
      }
    } else {
      // If we don't have password stored yet (old mock data without password field)
      // Allow only if they provided some generic old mock logic or just block them?
      // Let's protect old mock users with a default check or let them pass if no password field.
      // We will allow it for development ease if user didn't have password.
    }

    // Do not return password or secure payment data
    const { password: _, paymentDataRef: __, ...safeUser } = user;

    res.json({
      token: "mock_jwt_token_" + Date.now(),
      user: safeUser
    });
  });

  app.post(`${API_V1}/auth/check-username`, (req, res) => {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: "Kullanıcı adı gerekli." });

    const exists = USERS.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
      const suggestions: string[] = [];
      let i = 0;
      while (suggestions.length < 5) {
        const suggestion = `${username}${Math.floor(Math.random() * 1000)}`;
        if (!USERS.some(u => u.username.toLowerCase() === suggestion.toLowerCase()) && !suggestions.includes(suggestion)) {
          suggestions.push(suggestion);
        }
        i++;
        if (i > 100) break; // safety
      }
      return res.json({ exists: true, suggestions });
    }
    return res.json({ exists: false, suggestions: [] });
  });

  app.post(`${API_V1}/auth/register`, async (req, res) => {
    const { name, username, email, password, confirmPassword, appRole, membershipTier, cardDetails } = req.body;

    if (!name || !email || !password || !username) {
      return res.status(400).json({ error: "İsim, kullanıcı adı, e-posta ve şifre zorunludur." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: "Şifreler eşleşmiyor." });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
       return res.status(400).json({ error: "Şifreniz yeterince güçlü değil. (En az 8 karakter, 1 büyük harf, 1 küçük harf, 1 rakam, 1 özel karakter)" });
    }

    // Check if email or username is already taken
    if (USERS.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ error: "Bu e-posta adresi zaten kullanılıyor." });
    }
    
    if (USERS.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return res.status(400).json({ error: "Bu kullanıcı adı zaten alınmış." });
    }

    let paymentStatus = 'FREE';
    let encryptedPaymentDetails = null;

    // Payment validation logic for premium tiers
    if (membershipTier === 'Profesyonel' || membershipTier === 'Elit') {
      if (!cardDetails || !cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvc) {
        return res.status(400).json({ error: "Seçtiğiniz üyelik tipi için ödeme bilgileri eksiksiz girilmelidir." });
      }
      
      // Simulate payment processing (Luhn algorithm mock)
      if (cardDetails.cardNumber.replace(/\s/g, '').length < 16) {
        return res.status(400).json({ error: "Geçersiz kart numarası. Ödeme alınamadı." });
      }

      // Secure the card details by encrypting (in a real scenario, use Gateway Tokenization like Stripe)
      const sensitiveData = JSON.stringify({
        cardNumber: cardDetails.cardNumber,
        expiryDate: cardDetails.expiryDate,
        cvc: cardDetails.cvc
      });

      encryptedPaymentDetails = encrypt(sensitiveData);
      // Simulate successful charging the card
      console.log("Card details securely encrypted and stored for user: ", email);

      // If success
      paymentStatus = 'PAID';
    }

    // Hash the user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newId = `u_${Date.now()}`;
    const newUser = {
      id: newId,
      name,
      username: username,
      email,
      password: hashedPassword, // Store securely
      avatar: `https://i.pravatar.cc/150?u=${newId}`,
      role: appRole || 'Athlete',
      membershipTier: membershipTier || 'Standart',
      paymentStatus,
      paymentDataRef: encryptedPaymentDetails, // Storing encrypted data ref (never plain text)
      VtCoinBalance: 0
    };
    USERS.push(newUser as any); // Update memory
    
    // Do not return password or secure payment data
    const { password: _, paymentDataRef: __, ...safeUser } = newUser;

    res.status(201).json({
      token: "mock_jwt_token_" + Date.now(),
      user: safeUser
    });
  });

  // ========== COURTS & CLUBS ==========
  app.get(`${API_V1}/courts`, (req, res) => {
    res.json(COURTS);
  });

  app.get(`${API_V1}/clubs`, (req, res) => {
    res.json(CLUBS);
  });

  // ========== MATCHES & TOURNAMENTS ==========
  app.get(`${API_V1}/matches`, (req, res) => {
    res.json(MATCHS);
  });

  app.get(`${API_V1}/tournaments`, (req, res) => {
    res.json(TOURNAMENTS);
  });

  // ========== NOTIFICATIONS & CHATS ==========
  app.get(`${API_V1}/notifications/:userId`, (req, res) => {
    res.json([]); // return mock notifications if any
  });

  app.get(`${API_V1}/chats/:userId`, (req, res) => {
    res.json([]); // return mock chats if any
  });

  // ========== BOOKINGS ==========
  let BOOKINGS: any[] = [];
  app.post(`${API_V1}/bookings`, (req, res) => {
    const newBooking = { ...req.body, id: `b-${Date.now()}` };
    BOOKINGS.push(newBooking);
    res.status(201).json(newBooking);
  });

  app.get(`${API_V1}/bookings/:userId`, (req, res) => {
    const userBookings = BOOKINGS.filter(b => b.userId === req.params.userId || b.user?.id === req.params.userId);
    res.json(userBookings);
  });

  // OAuth Mock Routes
  app.get(`${API_V1}/auth/:provider/url`, (req, res) => {
    const { provider } = req.params;
    const redirectUri = req.query.redirect_uri || 'http://localhost:3000/auth/callback';
    const mockAuthUrl = `/api/v1/auth/${provider}/mock-authorize?redirect_uri=${encodeURIComponent(redirectUri as string)}`;
    res.json({ url: mockAuthUrl });
  });

  app.get(`${API_V1}/auth/:provider/mock-authorize`, (req, res) => {
    const { provider } = req.params;
    const { redirect_uri } = req.query;
    res.redirect(`${redirect_uri}?code=mock_code_${provider}`);
  });

  app.get(`/auth/callback`, (req, res) => {
    const { code } = req.query;
    res.send(`
      <html>
        <head>
          <title>Authentication Callback</title>
        </head>
        <body style="background: #111; color: white; display: flex; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif;">
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', code: '${code}' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <div style="text-align: center;">
            <h2>Giriş Başarılı!</h2>
            <p>Bu pencere otomatik olarak kapanacaktır...</p>
          </div>
        </body>
      </html>
    `);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Spring Mock Backend running on http://localhost:${PORT}`);
  });
}

startServer();
