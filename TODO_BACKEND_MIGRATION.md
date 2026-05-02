# VitaPlatz - Java Backend Geçiş Rehberi (Migration Guide)

Bu doküman, uygulamanın sanal backend'den (Virtual Backend) gerçek bir Java/Spring Boot backend'ine taşınması için gereken adımları içerir.

## 🚀 Genel Bakış
Uygulama şu anda **Repository + Adapter** mimarisiyle çalışmaktadır. Bu sayede UI bileşenleri verinin nereden geldiğini bilmez. Geçiş yapmak için sadece `DataRepository` içindeki flag'i değiştirmek ve gerçek endpoint'leri tanımlamak yeterlidir.

## 🛠️ Yapılması Gerekenler (TODO List)

| Dosya Yolu | Satır | Sorun / Mevcut Durum | Çözüm | Backend Etkisi | Notlar |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `src/services/api/repository.ts` | 8 | `USE_REAL_BACKEND = false` | `true` olarak değiştirilmeli. | Tüm veri akışı gerçek API'ye yönlenir. | En kritik adım. |
| `src/backend/virtualBackend.ts` | Tümü | Mock Data (statik JSON) | Bu dosya referans olarak tutulmalı, gerçek DB şeması buna göre kurulmalı. | - | Backend geliştiricisi bu şemayı izlemeli. |
| `src/services/api/adapter.ts` | Tümü | Manuel Mapping | Backend'den gelen snake_case alanları (örn: `author_id`) burada frontend tipine (`authorId`) maplenmeli. | Veri istikrarı. | Backend değiştikçe güncellenmeli. |
| `src/services/api/repository.ts` | 50-120 | Fetch Logic | Gerçek backend bağlantısı için `fetch` veya `axios` implementasyonu buraya eklenmeli. | Network trafiği. | `secureFetch` mantığı buraya entegre edilebilir. |
| `src/context/DataContext.tsx` | 47-73 | `hydrateMedia` | Pexels API bağımlılığı tamamen backend'e taşınmalı. | Performans + Maliyet. | Client sadece bitmiş URL almalı. |
| `src/context/DataContext.tsx` | 90-112 | `initData` | Tüm ana varlıklar (Feed, Courts, Matches, Tournaments, Users, Clubs) artık `DataRepository` üzerinden çekiliyor. | Veri bütünlüğü. | Bu fonksiyon backend geçişinde ana senkronizasyon noktasıdır. |
| `src/backend/virtualLicenseBackend.ts` | Tümü | Sanal Lisans Otoritesi | Gerçek bir lisans doğrulama servisiyle (SAAS) entegre edilmeli. | Güvenlik ve Sahiplik. | Yusuf Tekmil adına tescillidir. |

## ⚠️ Dikkat Edilmesi Gereken Kritik Noktalar

1.  **Auth Token**: Gerçek backend'den gelen JWT'nin header'lara eklenmesi süreci `secureFetch` (api.ts) içinde doğrulanmalıdır.
2.  **Pagination**: Şu an feed tüm veriyi (`DEMO_POSTS`) çekiyor. Backend tarafında `page` ve `limit` parametreleri eklenince `DataRepository` ve `Feed.tsx` buna göre güncellenmelidir.
3.  **İmza Doğrulama**: `VITE_API_SIGNING_KEY` kullanımı backend tarafında (Java Filter/Interceptor) mutlaka doğrulanmalıdır.
4.  **Hata Yönetimi**: `DataRepository.auth.login` içindeki hata fırlatma mantığı, backend'den gelen `401`, `403` hata kodlarına göre genişletilmelidir.

---
© Yusuf Tekmil - All Rights Reserved
