# Mimari Tasarım: Backend ve Veritabanı Entegrasyonu

## 1. Genel Bakış
Bu doküman, Vitaplatz uygulamasının backend (Spring Boot) ve frontend (React) katmanları arasındaki veri akışını, veritabanı yapısını ve entegrasyon stratejisini tanımlar.

## 2. Backend Mimarisi
- **Framework:** Spring Boot.
- **Veritabanı:** SQL (JpaRepository ile yapılandırılmıştır). Şu anda `domain` paketinde tanımlı olan yapılar kullanılıyor.
- **İletişim:** REST API (JSON formatında) üzerinden gerçekleşir.

## 3. Entegrasyon Stratejisi
- **Authentication:** Firebase Auth (Mevcut JWT tabanlı sistem yerine entegre edilecek).
- **Veri Senkronizasyonu:** Spring Boot, `PostService`, `UserService` gibi servisler üzerinden veritabanı işlemlerini yönetir.
- **Frontend iletişimi:** `src/services/api/adapter.ts` kullanılarak backend'den gelen snake_case verilerin front-end'in kullandığı camelCase'e dönüştürülmesi sağlanır.

## 4. Eksik Katmanlar ve İyileştirmeler
- **Firebase Admin SDK:** Backend'in Firebase Auth token'larını doğrulaması için gereklidir.
- **Audit Log:** Güvenlik ve izlenebilirlik için tüm krititik işlemlerin loglanması.
- **Webhook İşleyici:** Ödeme ve dış sistem bildirimlerini yönetmek için yeni bir `WebhookController` gereklidir.
