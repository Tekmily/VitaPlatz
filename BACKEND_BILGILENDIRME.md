# Backend Bilgilendirme (Backend Info)

Bu uygulama artık gerçek bir Express + Firebase/Firestore mimarisine sahiptir.

## Mimari Yapı
- **Database:** Firebase Firestore (NoSQL, Real-time)
- **Backend:** Node.js Express Server
- **Authentication:** Firebase Auth
- **Admin:** Firebase Admin SDK

## Katmanlar
1. **Entity:** `firebase-blueprint.json` dosyasında tanımlanan veri modelleri.
2. **Repository (Backend):** `server/repositories/` içinde Firestore ile etkileşime giren sınıflar.
3. **Controller (Backend):** `server.ts` içindeki API endpoint'leri.
4. **Repository (Frontend):** `src/services/api/repository.ts` içinde backend API'lerini çağıran yapı.
5. **Adapter:** `src/services/api/adapter.ts` içinde gelen veriyi normalize eden katman.

## Endpoint'ler
- `GET /api/users`: Tüm kullanıcıları getirir.
- `GET /api/posts`: Tüm gönderileri getirir.
- `GET /api/courts`: Tesisleri/Kortları getirir.
- `GET /api/clubs`: Kulüpleri getirir.
- `GET /api/matches`: Maçları getirir.
- `GET /api/tournaments`: Turnuvaları getirir.
- `GET /api/seed`: Veritabanını başlangıç verileriyle doldurur.

## Performans ve Güvenlik
- **Firestore Rules:** `firestore.rules` ile yetkilendirme kontrolü sağlanmıştır.
- **Helmet & CORS:** Sunucu tarafında güvenlik başlıkları ve CORS yapılandırılmıştır.
- **Lazy Loading:** Frontend tarafında veriler dinamik olarak çekilir.
