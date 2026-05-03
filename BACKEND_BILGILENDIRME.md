# Backend Bilgilendirme (Backend Info)

Bu uygulama artık gerçek bir Java 21 + Spring Boot + PostgreSQL mimarisine geçiş yapmıştır. Bu mimari tercih edilmiştir çünkü:
1. **Güçlü Veri Tutarlılığı:** PostgreSQL ile ACID uyumlu, ilişkisel bir veritabanı.
2. **Kurumsal Standartlar:** Spring Boot sayesinde güvenli, sürdürülebilir ve ölçeklenebilir bir backend altyapısı.
3. **JWT ile Güvenli Auth:** Spring Security ve JWT ile modern ve güvenli bir kimlik doğrulama sistemi.

## Mimari Yapı
- **Database:** PostgreSQL (İlişkisel Veritabanı)
- **Backend:** Java 21 + Spring Boot (REST API)
- **Authentication:** Spring Security + JWT
- **Migration:** Flyway veya Liquibase

## Katmanlar
1. **Entity:** Veritabanı tablolarını temsil eden JPA Entity'leri.
2. **DTO (Data Transfer Object):** Frontend ile backend arasında veri transferi yapan yapılar.
3. **Repository (Backend):** Spring Data JPA ile veritabanı işlemleri.
4. **Service (Backend):** İş mantığının (business logic) bulunduğu katman.
5. **Controller (Backend):** REST API endpoint'lerinin yönetildiği katman.
6. **Mapper:** Entity ve DTO dönüşümleri.

## Öncelikli Endpoint'ler
Tüm frontedn veri akışları aşağıdaki REST yapılarına bağlıdır:
- `GET /api/v1/auth/login`: JWT login için.
- `GET /api/v1/users`: Kullanıcı işlemleri için.
- `GET /api/v1/posts`: Gönderiler.
- `GET /api/v1/courts`: Kortlar.
- ... diğer domainler için benzer REST yapıları.

## Güvenlik
- **Spring Security:** Tüm API endpoint'leri JWT tabanlı token ile korunmaktadır.
- **Transactional Consistency:** PostgreSQL sayesinde veritabanı işlemleri atomik ve tutarlıdır.

