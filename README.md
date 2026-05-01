# VitaPlatz Backend Projesi

Bu proje, yüksek performanslı, ölçeklenebilir ve güvenli bir spor sosyal ağ platformunun backend mimarisini içermektedir. Proje **Java 21**, **Spring Boot 3.4.3** ve **Domain Driven Design (DDD)** felsefesiyle inşa edilmiştir.

## Mimari Özellikler
- **Java 21 & Spring Boot 3:** En güncel JVM teknolojileri ve framework yapısı.
- **DDD (Domain Driven Design):** Modüler ve izole domain bazlı mimari (`auth`, `user`, `post`, `booking`, `feed`, `live`, `search`, `hashtag`, vb.).
- **Veri Bütünlüğü:** PostgreSQL ilişkisel veritabanı, Flyway ile versiyonlanmış veritabanı migrasyonları.
- **Güvenlik:** Spring Security 6 ve JWT tabanlı kimlik doğrulama.
- **RESTful API:** Global hata yönetimi standartlarına uygun API dizaynı.

## Tamamlanan Modüller
- **Auth Modülü:** JWT tabanlı güvenli giriş, kayıt ve token yönetimi.
- **User/Profile Modülü:** Kullanıcı profilleri, biyografi, avatar yönetimi.
- **Post Modülü:** Metin, görsel veya video paylaşımları.
- **Booking Modülü:** Saha rezervasyon sistemi (Double booking engelleme).
- **Feed, Reels & Stories:** Sosyal medya akışları ve geçici içerikler.
- **Notification & Live Stream:** Bildirim sistemi ve canlı yayın altyapısı.

## Planlanan ve Devam Eden Çalışmalar
- **Explore Algoritması:** Kullanıcı ilgi alanlarına göre içerik sıralama.
- **Hashtag Analitiği:** Trend hashtag takibi.
- **Search Engine:** Gelişmiş içerik ve kullanıcı arama.

## Proje Dizini
Tüm iş mantığı `backend/src/main/java/com/vitaplatz` altında domain bazlı modüler yapıda tutulmaktadır. Veritabanı migrasyonları `backend/src/main/resources/db/migration` klasöründedir.

---
© 2026 Yusuf Tekmil. Tüm hakları saklıdır.
