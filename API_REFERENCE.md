# API Referansı (API Reference)

Bu doküman, uygulamanın dış dünya ile iletişim kurduğu API uç noktalarını (endpoints) ve servisleri açıklamaktadır.

*Not: Uygulama şu an büyük ölçüde istemci tarafında (mock verilerle) çalışmaktadır. Aşağıdaki API'ler, `server.ts` içinde tanımlanan veya dış servislerden çağrılan gerçek uç noktalardır.*

## 1. Dahili API'ler (`server.ts`)

Bu API'ler uygulamanın kendi Express.js sunucusu tarafından sağlanır.

### 1.1. Public Key Alma
- **Endpoint:** `GET /api/public-key`
- **Amaç:** İstemci tarafında hassas verileri (örn. kredi kartı bilgileri) şifrelemek için kullanılacak RSA public key'i döner.
- **Response:**
  ```json
  {
    "publicKey": "-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----\n"
  }
  ```

### 1.2. Ödeme İşleme (Simülasyon)
- **Endpoint:** `POST /api/process-payment`
- **Amaç:** Şifrelenmiş ödeme bilgilerini alır, sunucu tarafında private key ile çözer ve işlemi simüle eder.
- **Request Body:**
  ```json
  {
    "encryptedData": "base64_encoded_encrypted_string",
    "type": "booking", // veya "deposit" vb.
    "amount": 150
  }
  ```
- **Response (Başarılı):**
  ```json
  {
    "success": true,
    "message": "İşlem güvenli bir şekilde gerçekleştirildi ve banka onayı alındı."
  }
  ```
- **Response (Hata):**
  ```json
  {
    "error": "Veri çözme hatası. Lütfen tekrar deneyin."
  }
  ```

## 2. Harici Servisler (`src/services/`)

### 2.1. Video ve Görsel Servisi (`videoService.ts`)

Uygulama, dinamik içerik (video, resim) çekmek için Pexels API'sini kullanır.

- **API Base URL:** `https://api.pexels.com/v1/` ve `https://api.pexels.com/videos/`
- **Kimlik Doğrulama:** Header içinde `Authorization` anahtarı ile API key gönderilir.

#### Fonksiyonlar:
- `getVideo(query: string)`: Verilen arama terimine göre yatay (landscape) bir video URL'si döner.
- `getShortVideo(query: string)`: Verilen arama terimine göre dikey (portrait) bir video URL'si döner (Reels/Shorts için).
- `getImage(query: string)`: Verilen arama terimine göre bir görsel URL'si döner.
- `getTeamLogo(teamName: string)`: Takım ismine göre logo olabilecek bir görsel döner.

### 2.2. Yapay Zeka Servisi (Gemini API)

Uygulama, AI Scout (Yetenek Analizi) ve Virtual Coach özellikleri için Google Gemini API'sini kullanır.

- **Paket:** `@google/genai`
- **Kullanım Yeri:** `src/components/AIScout/AIScout.tsx` ve `src/components/VirtualCoach/VirtualCoach.tsx` (Eğer implemente edildiyse)
- **Amaç:** Kullanıcının yüklediği video veya görselleri analiz ederek yetenek değerlendirmesi yapmak veya antrenman tavsiyeleri vermek.
- **Kimlik Doğrulama:** `process.env.GEMINI_API_KEY` üzerinden sağlanır.

## 3. Gelecekte Eklenecek API'ler (Planlanan)

Gerçek bir veritabanı (örn. Firebase veya PostgreSQL) entegre edildiğinde aşağıdaki API uç noktaları oluşturulacaktır:

- **Auth:** `/api/auth/login`, `/api/auth/register`, `/api/auth/logout`
- **Users:** `/api/users/:id`, `/api/users/:id/follow`
- **Posts:** `/api/posts`, `/api/posts/:id/like`, `/api/posts/:id/comment`
- **Courts & Bookings:** `/api/courts`, `/api/bookings`, `/api/bookings/create`
- **Messages:** `/api/messages`, `/api/messages/send`
