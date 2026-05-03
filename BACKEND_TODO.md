# VitaPlatz - Java Backend Roadmap & TODO

Bu sistem Yusuf Tekmil tarafından belirlenen kurallar çerçevesinde Java 21 + Spring Boot + PostgreSQL kullanılarak inşa edilmiştir.

## ✅ Tamamlananlar (Completed)
- [x] Java 21 Spring Boot Proje Kurulumu
- [x] PostgreSQL Veritabanı ve Flyway Migrasyonu (V1)
- [x] JWT Tabanlı Stateless Kimlik Doğrulama (Spring Security)
- [x] Entity İlişkileri (OneToMany, ManyToOne) ve UUID Kullanımı
- [x] Transactional Service Katmanı
- [x] Frontend API Entegrasyonu (DataRepository secureFetch)
- [x] Media Upload Sistemi (Spring Boot tabanlı)
- [x] Data Seeding (Veritabanı başlangıç verileri)

## 🚀 Bekleyenler (Upcoming)
- [ ] Profil Resmi Güncelleme (Backend Entegrasyonu)
- [ ] Push Notification (Firebase Messaging via Java SDK)
- [ ] Real-time Chat (WebSocket / Spring Message)
- [ ] Ödeme Sistemi (Stripe / Iyzico Entegrasyonu)
- [ ] Gelişmiş Filtreleme ve Sayfalama (Spring Data JPA Specification)
- [ ] Redis Caching (Performans için)

## ⚠️ Güvenlik Notları
- JWT `secret-key` env üzerinden yönetilmeli.
- CORS ayarları prodüksiyon ortamında kısıtlanmalı.
- SQL Injection koruması JPA tarafından sağlanmaktadır.

---
© 2026 Yusuf Tekmil
