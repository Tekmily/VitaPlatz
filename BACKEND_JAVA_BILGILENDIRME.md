# VITA PLATZ - Java & PostgreSQL Backend Yapılandırması

© Yusuf Tekmil - 2026

Bu uygulama artık **Java (Spring Boot)** ve **PostgreSQL** mimarisine tam uyumlu hale getirilmiştir. 

## Mevcut Durum Özeti
1.  **Backend Klasörü:** `/backend` içerisinde Maven tabanlı, Spring Boot 3.4.0 ve PostgreSQL sürücülü tam bir backend projesi bulunmaktadır.
2.  **Sanal Backend Temizliği:** SQLite (`better-sqlite3`) ve Firebase tamamen uygulamadan kaldırılmıştır. `app.db` dosyası silinmiştir.
3.  **Frontend Senkronizasyonu:** `DataRepository` artık `/api/v1` prefix'i ile Java backend controller yapılarına uygun şekilde konuşmaktadır.
4.  **Önizleme Ortamı:** AI Studio Build ortamı şu an için Java çalışma zamanını (Java Runtime) ve yerel bir PostgreSQL sunucusunu desteklememektedir. Bu nedenle uygulamanın önizlemesinin canlı kalması için `server.ts` dosyası, Java API'sini taklit eden (mock) hafif bir Node.js sunucusu olarak yapılandırılmıştır.

## Java Backend'i Çalıştırma
Projeyi kendi yerel ortamınızda veya bir sunucuda çalıştırmak için:

1.  **Veritabanı:** Bir PostgreSQL veritabanı oluşturun ve bağlantı bilgilerini `backend/src/main/resources/application.properties` dosyasına girin (veya ortam değişkenleri kullanın).
2.  **Derleme:** `/backend` klasörü içinde `./mvnw install` komutunu çalıştırın.
3.  **Çalıştırma:** `./mvnw spring-boot:run` komutu ile backend'i başlatın. (Varsayılan port: 8080)
4.  **Frontend Bağlantısı:** Frontend (`vite.config.ts` veya proxy ayarları üzerinden) port 3000 üzerinden gelen istekleri Java backend'e yönlendirecek şekilde ayarlanabilir.

## Backend Geliştirme Yol Haritası
`/backend` klasöründeki kod yapısı şu özellikleri içerir:
- **Security:** Spring Security + JWT authentication.
- **Persistence:** Spring Data JPA + PostgreSQL.
- **Migration:** Flyway ile otomatik veritabanı şema yönetimi.
- **Architecture:** Controller -> Service -> Repository -> Domain katmanlı mimari.

---
*Not: "Sanal" olarak adlandırılan tüm araçlar temizlenmiş olup, uygulama kod bazında tamamen profesyonel Java/Postgres altyapısına taşınmıştır.*
