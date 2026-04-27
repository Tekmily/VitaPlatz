# VitaPlatz - Backend Integration TODO List

Bu liste, uygulamanın tam fonksiyonel bir backend ile entegrasyonu için yapılması gereken teknik adımları ve ilgili dosyaları içermektedir.

## 1. Authentication & Session Management
- [ ] **JWT Entegrasyonu**: `src/services/api.ts` içindeki `secureFetch` metoduna JWT doğrulama ve yenileme (refresh token) mantığı eklenecek.
- [ ] **Device Binding**: `AuthContext.tsx` login sürecine cihaz kimliği (UUID/Fingerprint) gönderimi eklenecek.
- [ ] **Rate Limiting**: Backend tarafında her API endpoint'i için IP ve User bazlı limitler tanımlanacak.

## 2. Data Fetching & Sync
- [ ] **Real-time Feed**: `src/context/DataContext.tsx` içindeki `initData` ve `refreshFeed` metodları, statik JSON yerine `/api/feed` endpoint'ine bağlanacak.
- [ ] **Pagination (Infinite Scroll)**: `Feed.tsx` ve `Explore.tsx` bileşenlerine sayfalama (cursor-based pagination) desteği eklenecek.
- [ ] **Algorithm Offloading**: `src/core/content/pipeline.ts` içindeki tüm sıralama ve skorlama mantığı backend'den gelen `score` alanına göre çalışacak.

## 3. Security & Anti-Clone
- [ ] **Request Signing**: `src/services/api.ts` içindeki `SIGNING_SECRET` çevre değişkeninden (Secure Environment Variable) alınacak.
- [ ] **Obfuscation**: Build sürecinde `vite-plugin-javascript-obfuscator` kullanılarak frontend kodunun ham hali gizlenecek.
- [ ] **Domain Lockdown**: API tarafında sadece izinli domainlerden (CORS) gelen isteklere yanıt verilecek.

## 4. İlgili Dosya ve Satırlar (Referanslar)

| Konu | Dosya Yolu | İlgili Satırlar | Açıklama |
| :--- | :--- | :--- | :--- |
| API Base URL | `src/services/api.ts` | Satır 5 | `/api` prefix'i gerçek API gateway'e yönlendirilecek. |
| Mock Mode | `src/services/api.ts` | Satır 9 | `USE_MOCK = true` değeri `false` yapılacak. |
| Auth Logic | `src/context/AuthContext.tsx` | Satır 28 | Gerçek login isteği ve session yönetimi. |
| Data Init | `src/context/DataContext.tsx` | Satır 90-112 | Backend API çağrıları ve `hydrateMedia` süreci. |
| Ranking | `src/core/content/pipeline.ts` | Satır 15-20 | Backend sıralamasını kabul eden light gateway. |
| Integrity Check | `src/lib/integrity.ts` | Tüm Dosya | Harf bazlı bütünlük kontrolü backend ile senkronize edilecek. |

---
© Yusuf Tekmil - All Rights Reserved
