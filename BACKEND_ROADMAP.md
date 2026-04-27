# VitaPlatz - Backend Entegrasyon Yol Haritası (TODO)

Bu dosya, uygulamanın simülasyon modundan gerçek backend moduna geçişi için yapılması gereken kritik güncellemeleri listeler.

## 🛠️ Temel Yapılandırma

| Konum | Dosya | Satır (Yaklaşık) | Açıklama |
| :--- | :--- | :--- | :--- |
| `root` | `.env` | 5-8 | `JWT_SECRET`, `VITE_API_SIGNING_KEY` ve `ALLOWED_ORIGINS` değerlerini gerçek üretim (production) değerleriyle güncelle. |
| `src/services` | `api.ts` | 9 | `const USE_MOCK = true;` değerini `false` olarak ayarla. |
| `root` | `server.ts` | 13-17 | `DEMO_DATA` importlarını kaldır, gerçek bir veritabanı (MongoDB/PostgreSQL) bağlantısı kur. |

## 📦 Veri Akışı ve Algoritmalar

### 1. İçerik ve Feed (Akış)
- **Konum:** `server.ts` -> `FeedEngine` (Satır 60-70)
- **Yapılacaklar:** `getRankedFeed` fonksiyonuna gerçek makine öğrenmesi veya kullanıcı ilgi puanlama algoritmasını bağla. Şu an rastgele (`sort(() => Math.random() - 0.5)`) dönüyor.
- **Konum:** `src/context/DataContext.tsx` (Satır 40-100)
- **Yapılacaklar:** `hydrateMedia` sistemini backend'e taşı. Client, resimlerin/videoların son hallerini backend'den URL olarak almalı, asenkron Pexels araması yapmamalı.

### 2. Kimlik Doğrulama (Auth)
- **Konum:** `src/context/AuthContext.tsx`
- **Yapılacaklar:** `login` fonksiyonu şu an her email ile giriş yapabiliyor. Backend'de şifre doğrulama ve gerçek JWT imzalama sürecini aktif et.
- **Konum:** `server.ts` (Satır 75)
- **Yapılacaklar:** `DEMO_USERS` üzerinden find yapmak yerine veritabanı sorgusu (`Users.findOne({ email })`) yapacak şekilde revize et.

### 3. Güvenlik ve Anti-Clone
- **Konum:** `server.ts` -> `verifySignature`
- **Yapılacaklar:** İstek imzalama (request signing) mantığını geliştir. Client'tan gelen `x-api-signature` değerini; metot, path, timestamp ve gizli key ile hashleyerek backend'de doğrula.
- **Konum:** `src/services/api.ts` -> `secureFetch`
- **Yapılacaklar:** Uygulama imzalanmış (signed) istekleri göndermeye hazır, ancak backend tarafındaki `verifySignature` middleware'i şu an her şeyi geçecek şekilde (simplified) bırakıldı.

## 🚀 Performans ve Optimizasyon
- **Konum:** `src/context/DataContext.tsx`
- **Yapılacaklar:** `setIsAppLoading(true)` durumlarını, backend'den gelen pagination (sayfalama) verilerine göre optimize et. Infinite scroll (sonsuz kaydırma) için API'ye `page` ve `limit` parametrelerini bağla.
- **Konum:** `src/core/content/pipeline.ts`
- **Yapılacaklar:** Frontend'de kalan son ranking (sıralama) kırıntılarını tamamen temizle, sadece backend'in gönderdiği listeyi olduğu gibi render et.

---
© Yusuf Tekmil - All Rights Reserved
