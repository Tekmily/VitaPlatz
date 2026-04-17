/**
 * PURPOSE:
 * VitaPlatz uygulamasının backend servislerini yöneten ana sunucu dosyasıdır.
 * 
 * WHY:
 * Güvenli veri iletimi (RSA şifreleme), ödeme simülasyonu ve uygulamanın statik
 * olarak servis edilmesi (Express/Vite entegrasyonu) için gereklidir.
 * 
 * HOW:
 * - RSA Public/Private key çifti oluşturur.
 * - API endpoint'leri aracılığıyla şifrelenmiş ödeme verilerini işler.
 * - Geliştirme ortamında Vite middleware'i kullanır, production'da 'dist' klasörünü sunar.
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
   */
  app.get("/api/public-key", (req, res) => {
    res.json({ publicKey });
  });

  /**
   * PURPOSE:
   * Şifrelenmiş ödeme verilerini alır, çözer ve işler.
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

      // SECURITY: In a real app, integrate with a Payment Gateway (Stripe, Iyzico etc.)
      console.log(`[PAYMENT] Processing: ${type || 'standard'} | Amount: ${amount || 0}`);
      console.log(`[SECURE] Card: ${cardInfo.cardNumber.replace(/\d(?=\d{4})/g, "*")} | Holder: ${cardInfo.cardholderName}`);

      // Simulate saving to DB and bank communication
      res.json({ 
        success: true, 
        message: "İşlem güvenli bir şekilde gerçekleştirildi ve banka onayı alındı.",
        transactionId: `TXN-${Date.now()}`
      });
    } catch (error) {
      console.error("[SECURE] Decryption/Payment Failed:", error);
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
