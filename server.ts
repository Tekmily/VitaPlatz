/**
 * PURPOSE:
 * Bu dosya, uygulamanın Express.js tabanlı backend sunucusunu tanımlar.
 * 
 * WHY:
 * Hem API uç noktalarını (örneğin güvenli ödeme işlemleri) sunmak hem de
 * React uygulamasını (Vite middleware veya statik dosyalar aracılığıyla) servis etmek için gereklidir.
 * 
 * HOW:
 * - Express.js kullanılarak bir HTTP sunucusu oluşturulur.
 * - RSA anahtar çifti oluşturularak güvenli veri iletişimi (şifreleme/çözme) sağlanır.
 * - Geliştirme ortamında Vite middleware, production ortamında statik dosya sunumu kullanılır.
 * 
 * CONTEXT:
 * Uygulamanın ana giriş noktasıdır (backend). `npm run dev` veya `npm start` ile tetiklenir.
 */
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import crypto from "crypto";
import bodyParser from "body-parser";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(bodyParser.json());

  /**
   * PURPOSE:
   * Güvenli iletişim için RSA anahtar çifti (Public/Private Key) oluşturur.
   * 
   * WHY:
   * Ödeme bilgileri gibi hassas verilerin istemciden sunucuya şifrelenerek gönderilmesini sağlar.
   */
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: "spki",
      format: "pem",
    },
    privateKeyEncoding: {
      type: "pkcs8",
      format: "pem",
    },
  });

  // API Routes
  
  /**
   * PURPOSE:
   * İstemciye public key'i (açık anahtar) döner.
   * 
   * CONTEXT:
   * Frontend, hassas verileri şifrelemeden önce bu endpoint'ten public key'i alır.
   */
  app.get("/api/public-key", (req, res) => {
    res.json({ publicKey });
  });

  /**
   * PURPOSE:
   * Şifrelenmiş ödeme verilerini alır, çözer ve işler.
   * 
   * HOW:
   * - İstemciden gelen `encryptedData` alınır.
   * - Sunucudaki `privateKey` kullanılarak veri çözülür (decrypt).
   * - Çözülen veri konsola yazdırılır (simülasyon).
   */
  app.post("/api/process-payment", (req, res) => {
    try {
      const { encryptedData, type, amount } = req.body;
      
      if (!encryptedData) {
        return res.status(400).json({ error: "No encrypted data provided" });
      }

      // Decrypt using Private Key
      const decryptedData = crypto.privateDecrypt(
        {
          key: privateKey,
          padding: crypto.constants.RSA_PKCS1_PADDING,
        },
        Buffer.from(encryptedData, "base64")
      );

      const cardInfo = JSON.parse(decryptedData.toString());

      console.log(`--- SECURE ${type ? type.toUpperCase() : 'PAYMENT'} DATA RECEIVED ---`);
      console.log("Cardholder:", cardInfo.cardholderName);
      console.log("Card Number (Masked):", cardInfo.cardNumber.replace(/\d(?=\d{4})/g, "*"));
      console.log("Expiry:", cardInfo.expiry);
      if (amount) console.log("Amount:", amount);
      console.log("----------------------------");

      // Simulate saving to DB and bank communication
      res.json({ 
        success: true, 
        message: "İşlem güvenli bir şekilde gerçekleştirildi ve banka onayı alındı." 
      });
    } catch (error) {
      console.error("Decryption error:", error);
      res.status(500).json({ error: "Veri çözme hatası. Lütfen tekrar deneyin." });
    }
  });

  /**
   * PURPOSE:
   * Frontend uygulamasını servis eder.
   * 
   * HOW:
   * - Geliştirme (development) ortamında Vite middleware kullanılarak HMR ve hızlı derleme sağlanır.
   * - Üretim (production) ortamında `dist` klasöründeki statik dosyalar sunulur.
   */
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
