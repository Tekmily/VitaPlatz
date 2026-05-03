# Vitaplatz Java Backend System

Bu backend sistemi Yusuf Tekmil tarafından belirlenen kurallar çerçevesinde yalnızca **Java 21, Spring Boot ve PostgreSQL** kullanılarak inşa edilmiştir.

## Neden Bu Mimari Seçildi?
- **Güvenlik:** Spring Security ve JWT ile kurumsal düzeyde kimlik doğrulama.
- **Veri Sağlamlığı:** PostgreSQL ilişkisel veritabanı ve UUID kullanımıyla yüksek tutarlılık.
- **Ölçeklenebilirlik:** Spring Boot'un modüler yapısı sayesinde kolay genişletilebilirlik.

## Teknik Detaylar
- **Java Sürümü:** 21 (LTS)
- **Framework:** Spring Boot 3.4.0
- **Veritabanı:** PostgreSQL (Entity-Relation Mapping via Hibernate)
- **Güvenlik:** Stateless JWT Authentication
- **Bağımlılık Yönetimi:** Maven (pom.xml)

## Katmanlı Mimari
- **Entity:** `com.vitaplatz.backend.domain`
- **Repository:** `com.vitaplatz.backend.repository`
- **Service/Logic:** `com.vitaplatz.backend.config` (Güvenlik ve Seeder)
- **Controller:** `com.vitaplatz.backend.controller` (REST Endpoints)

## Frontend Entegrasyonu
Frontend (`DataRepository.ts`), `/api/v1/` altındaki endpoint'lere bağlanacak şekilde güncellenmiştir. Backend erişilemez olduğunda frontend yerel statik veriye (`constants/appData.ts`) geri dönerek kesintisiz çalışma sağlar.
