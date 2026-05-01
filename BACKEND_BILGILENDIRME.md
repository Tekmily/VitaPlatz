# Vitaplatz Backend Architecture (Production Grade)

Bu proje **Java 21, Spring Boot 3.4.3** kullanılarak **Domain Driven Design (DDD)** felsefesiyle inşa edilmiştir.

## Temel Tasarım İlkeleri
1. **Modülerlik:** Her domain (`auth`, `user`, `booking`, `feed`, `live`, `post`) kendi içinde izoledir.
2. **Güvenlik:** JWT tabanlı `Spring Security 6` kullanılmaktadır.
3. **Veri Bütünlüğü:** `PostgreSQL` ile ilişkisel veritabanı yapısı, `Flyway` ile versiyonlanmış migrasyonlar sağlanmaktadır.
4. **API:** `RESTful` standartlarındadır ve global hata yönetimine sahiptir.

## Tamamlanan Modüller
- **Auth:** Tüm kullanıcı giriş/çıkış ve register işlemleri JWT ile yönetilir.
- **Post:** Kullanıcıların metin, görsel veya video paylaşımlarını (`PostEntity`) yönetir.
- **Profile:** Kullanıcıların profil detaylarını (bio, avatar, vb.) yönetir.
- **Booking & Field:** Rezervasyon sistemi `unique_booking_slot` ile double booking engeller.
- **Reels & Stories:** Kısa videolar (Reels) ve 24 saatlik geçici içerikler (Stories) için entity ve tablolar oluşturuldu.
- **Notification & Live:** Bildirim yönetimi ve Canlı yayın yapıları eklendi.

## Adım Adım Geliştirme Planı
- **Adım 1:** Temel yapılandırma, Maven/POM upgrade ve Flyway entegrasyonu (Tamamlandı).
- **Adım 2:** Veritabanı Entity ve Migration (Flyway) yapılandırması.
- **Adım 3:** Security modülü ve JWT Filter chain implementasyonu.
- **Adım 4:** Diğer Domain Modülleri (Feed, Reels, Booking, vb.).

## Frontend Entegrasyonu
Frontend ekibi, `backend/` klasöründeki API dökümantasyonunu baz alacaktır.
Tüm isteklerde `Authorization: Bearer <token>` kullanımı zorunludur.
`Post` işlemleri için `POST /api/v1/posts` endpoint'i kullanılmaktadır.
