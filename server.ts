// Java Spring Boot Mock for Node.js Preview Environment
// This mimics the Java/PostgreSQL backend for preview purposes, as Java cannot run in this shell.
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

// Create a simple in-memory cache to simulate Redis caching
class MockRedisCache {
  private cache = new Map<string, { value: any, expiry: number }>();
  
  set(key: string, value: any, ttlSeconds: number) {
    this.cache.set(key, { value, expiry: Date.now() + ttlSeconds * 1000 });
  }
  
  get(key: string) {
    const item = this.cache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    return item.value;
  }
  
  delete(key: string) {
    this.cache.delete(key);
  }
}
const redisCache = new MockRedisCache();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
  apiVersion: '2026-04-22.dahlia' // Updated to match expected type from lint error
});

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

  const httpServer = http.createServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("WebSocket client connected:", socket.id);
    
    socket.on("join", (userId) => {
      socket.join(userId);
      console.log(`User ${userId} joined WebSocket room`);
    });

    socket.on("disconnect", () => {
      console.log("WebSocket client disconnected:", socket.id);
    });
  });

  app.use(cors());
  
  // Webhook needs raw body
  app.use('/api/v1/payments/webhook', express.raw({ type: 'application/json' }));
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
    const { name, username, email, phoneNumber, password, confirmPassword, appRole, membershipTier, cardDetails } = req.body;

    if (!name || !email || !password || !username || !phoneNumber) {
      return res.status(400).json({ error: "İsim, kullanıcı adı, e-posta, telefon ve şifre zorunludur." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: "Şifreler eşleşmiyor." });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!passwordRegex.test(password)) {
       return res.status(400).json({ error: "Şifreniz yeterince güçlü değil. (En az 8 karakter, 1 büyük harf, 1 küçük harf, 1 rakam ve 1 özel karakter içermelidir)" });
    }

    // Check if email, username or phone is already taken
    if (USERS.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ error: "Bu e-posta adresi zaten kullanılıyor." });
    }
    
    if (USERS.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return res.status(400).json({ error: "Bu kullanıcı adı zaten alınmış." });
    }

    if (USERS.some(u => u.phoneNumber === phoneNumber)) {
      return res.status(400).json({ error: "Bu telefon numarası zaten kullanımda." });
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
      phoneNumber,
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

  app.post(`${API_V1}/auth/reset-password`, (req, res) => {
    const { identifier } = req.body;
    const user = USERS.find(u => u.email === identifier || u.phoneNumber === identifier || u.username === identifier);
    
    if (!user) {
      return res.status(404).json({ error: "Kullanıcı bulunamadı." });
    }

    // Simulating sending reset email/sms
    console.log(`Reset link sent to ${user.email} or ${user.phoneNumber}`);
    res.json({ message: "Şifre sıfırlama bağlantısı gönderildi." });
  });

  app.patch(`${API_V1}/users/:id`, (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const userIndex = USERS.findIndex(u => u.id === id);

    if (userIndex === -1) {
      return res.status(404).json({ error: "Kullanıcı bulunamadı." });
    }

    // Check uniqueness for email/phone/username if they are being updated
    if (updates.email && USERS.some(u => u.id !== id && u.email.toLowerCase() === updates.email.toLowerCase())) {
      return res.status(400).json({ error: "Bu e-posta adresi başka bir kullanıcı tarafından kullanılıyor." });
    }
    if (updates.phoneNumber && USERS.some(u => u.id !== id && u.phoneNumber === updates.phoneNumber)) {
      return res.status(400).json({ error: "Bu telefon numarası başka bir kullanıcı tarafından kullanılıyor." });
    }
    if (updates.username && USERS.some(u => u.id !== id && u.username.toLowerCase() === updates.username.toLowerCase())) {
      return res.status(400).json({ error: "Bu kullanıcı adı başka bir kullanıcı tarafından kullanılıyor." });
    }

    // Include coverPhoto, bio, avatar, etc.
    USERS[userIndex] = { ...USERS[userIndex], ...updates };
    
    // Invalidate cache
    redisCache.delete(`user_${id}`);

    const { password: _, ...safeUser } = USERS[userIndex];
    res.json(safeUser);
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
  let NOTIFICATIONS: any[] = [];

  app.get(`${API_V1}/notifications/:userId`, (req, res) => {
    const userNotifications = NOTIFICATIONS.filter(n => n.userId === req.params.userId);
    res.json(userNotifications);
  });

  app.post(`${API_V1}/notifications`, (req, res) => {
    const { userId, type, message, data } = req.body;
    if (!userId || !message) {
      return res.status(400).json({ error: "userId and message are required" });
    }

    const newNotification = {
      id: `n-${Date.now()}`,
      userId,
      type: type || 'GENERAL',
      message,
      data: data || {},
      isRead: false,
      createdAt: new Date().toISOString()
    };

    NOTIFICATIONS.unshift(newNotification);

    // Emit real-time WebSocket event
    io.to(userId).emit("new_notification", newNotification);

    res.status(201).json(newNotification);
  });

  app.patch(`${API_V1}/notifications/:id/read`, (req, res) => {
    const notification = NOTIFICATIONS.find(n => n.id === req.params.id);
    if (notification) {
      notification.isRead = true;
      return res.json(notification);
    }
    res.status(404).json({ error: "Notification not found" });
  });

  let CHATS: any[] = [
    { id: 'chat_1', users: ['u_1', 'u_2'], messages: [{ id: 'm_1', senderId: 'u_2', text: 'Merhaba!', isRead: true, timestamp: new Date().toISOString() }], archived: false }
  ];

  app.get(`${API_V1}/chats/:userId`, (req, res) => {
    const userChats = CHATS.filter(c => c.users.includes(req.params.userId) && !c.archived);
    res.json(userChats);
  });

  app.patch(`${API_V1}/chats/:chatId/archive`, (req, res) => {
    const chat = CHATS.find(c => c.id === req.params.chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    chat.archived = true;
    res.json({ message: "Chat archived successfully" });
  });

  app.delete(`${API_V1}/chats/:chatId`, (req, res) => {
    CHATS = CHATS.filter(c => c.id !== req.params.chatId);
    res.json({ message: "Chat deleted permanently" });
  });

  app.post(`${API_V1}/chats/:chatId/messages`, (req, res) => {
    const { senderId, text } = req.body;
    const chat = CHATS.find(c => c.id === req.params.chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    const newMessage = { id: `m_${Date.now()}`, senderId, text, isRead: false, timestamp: new Date().toISOString() };
    chat.messages.push(newMessage);
    
    // Real-time emit to other users
    chat.users.forEach((uid: string) => {
      if (uid !== senderId) {
        io.to(uid).emit("new_message", { chatId: chat.id, message: newMessage });
      }
    });

    res.status(201).json(newMessage);
  });

  app.patch(`${API_V1}/chats/:chatId/messages/read`, (req, res) => {
    const { userId } = req.body;
    const chat = CHATS.find(c => c.id === req.params.chatId);
    if (!chat) return res.status(404).json({ error: "Chat not found" });
    
    let updatedCount = 0;
    chat.messages.forEach((m: any) => {
      if (m.senderId !== userId && !m.isRead) {
        m.isRead = true;
        updatedCount++;
      }
    });

    // Notify sender that messages were read
    const otherUser = chat.users.find((u: string) => u !== userId);
    if (otherUser && updatedCount > 0) {
      io.to(otherUser).emit("messages_read", { chatId: chat.id, readerId: userId });
    }

    res.json({ message: `${updatedCount} messages marked as read` });
  });

  // ========== PAYMENTS (Stripe) ==========
  app.post(`${API_V1}/payments/create-checkout-session`, async (req, res) => {
    try {
      const { priceId, userId, successUrl, cancelUrl } = req.body;
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId || 'price_1Mock',
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: successUrl || 'http://localhost:3000/settings?success=true',
        cancel_url: cancelUrl || 'http://localhost:3000/settings?canceled=true',
        client_reference_id: userId
      });
      res.json({ url: session.url, sessionId: session.id });
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Payment initialization failed' });
    }
  });

  app.post(`${API_V1}/payments/webhook`, (req, res) => {
    const sig = req.headers['stripe-signature'];
    try {
      // In a real app we construct event with stripe.webhooks.constructEvent(req.body, sig, endpointSecret)
      // Here we simulate successful parsing
      const event = JSON.parse(req.body.toString());
      if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        const userId = session.client_reference_id;
        console.log(`Payment successful for user: ${userId}`);
        // update user subscription tier
        const user = USERS.find(u => u.id === userId);
        if (user) {
          user.paymentStatus = 'PAID';
          if (user.id) redisCache.delete(`user_${user.id}`);
        }
      }
      res.json({ received: true });
    } catch (err: any) {
      res.status(400).send(`Webhook Error: ${err.message}`);
    }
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

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Spring Mock Backend running on http://localhost:${PORT}`);
  });
}

startServer();
