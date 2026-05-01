# VitaPlatz - Proje Dokümantasyonu

VitaPlatz, spor dünyasını dijitalleştiren, sosyal ağ dinamikleri ile tesis yönetimini birleştiren hibrit bir platformdur. Bu doküman, projenin teknik yapısını ve bileşenlerini detaylandırmak amacıyla hazırlanmıştır.

## 📂 Genel Proje Yapısı

Proje, sürdürülebilirlik ve ölçeklenebilirlik için üç ana servis katmanına ayrılmıştır:

### 1. 🎨 Frontend (`/frontend`)
React 19, TypeScript ve Vite kullanılarak geliştirilen modern SPA katmanı.
- **`frontend/components/`**: Yeniden kullanılabilir UI bileşenleri.
    - `ui/`: Buton, Input, Modal, Dropdown gibi temel tasarım elementleri.
    - `layout/`: Navbar, Sidebar ve sayfa iskeletleri.
    - `Feed/`, `Booking/`, `Auth/`: Özelliğe özel (feature-specific) UI bileşenleri.
- **`frontend/features/`**: Karmaşık iş mantığına sahip servis modülleri.
- **`frontend/hooks/`**: Uygulama genelinde kullanılan özel React hook'ları.
    - `useAuth.ts`: Kullanıcı oturum yönetimi.
    - `useMap.ts`: Harita etkileşimleri.
- **`frontend/store/`**: Zustand ile yönetilen merkezi durum yönetimi (Global State).
- **`frontend/repositories/`**: Veri erişim soyutlaması. Frontend, verinin nereden geldiğini bilmeden bu katman üzerinden veri ister.
- **`frontend/services/`**: API çağrılarını gerçekleştiren ve gelen veriyi frontend modellerine dönüştüren (adapte eden) katman.
- **`frontend/context/`**: Proje geneline yayılan tema, dil ve yetkilendirme bağlamları.
- **`frontend/types/`**: TypeScript arayüzleşleri ve tip tanımlamaları.

### 2. ⚙️ Backend (`/backend`)

#### ☕ Java Backend (`/backend/java`)
Platformun "beyni" olan bu katman, Spring Boot 3.4 ve Java 21 ile geliştirilmiştir.
- **`com.vitaplatz.auth`**: JWT tabanlı güvenli kimlik doğrulama, rollere göre erişim kontrolü (Role-Based Access Control).
- **`com.vitaplatz.booking`**: Saha rezervasyon motoru, dinamik fiyatlandırma ve takvim yönetimi.
- **`com.vitaplatz.user`**: Kullanıcı ekosistemi, profil yönetimi ve sosyal grafo (takipçi ilişkileri).
- **`com.vitaplatz.post`**: Çoklu ortam destekli gönderi paylaşım sistemi ve etkileşim motoru.
- **`com.vitaplatz.feed`**: Kullanıcıya özel içerik akışı sağlayan akıllı sıralama algoritmaları.
- **`com.vitaplatz.notification`**: WebSocket ve Push tabanlı gerçek zamanlı bildirim yönetimi.
- **`com.vitaplatz.search`**: Esnek ve hızlı arama mekanizması.

#### 🚀 Express Proxy (`/backend/express`)
Development ortamında API isteklerini yönlendiren ve frontend geliştiricisinin Java backend çalışmasa bile demo veriyle çalışabilmesini sağlayan orta katman.

### 3. 🗄️ Database
Veritabanı işlemleri **backend/java/src/main/resources/db/migration** altında tutulur.
- **Flyway Migrations**: SQL şemalarının versiyon kontrollü takibi. Her bir değişim (V1, V2, ...) izlenebilir ve geri alınabilir.
- **PostgreSQL**: İlişkisel veri yapısı ile veri tutarlılığı sağlar.

## 🛠️ Teknolojik Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand, Lucide Icons, Leaflet.
- **Backend**: Java 21, Spring Boot 3.4.3, Hibernate (JPA), Spring Security, JWT, Express.js (Proxy).
- **Veritabanı**: PostgreSQL, H2 (Testing), Flyway.
- **Mimari**: Domain Driven Design (DDD), Modular Monolith, Repository Pattern, Adapter Pattern.

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- **Node.js**: v18 ve üzeri.
- **Java**: JDK 21.
- **Maven**: Bağımlılık yönetimi için.

### Adımlar
1. Ana dizinde `npm install` komutunu çalıştırarak bağımlılıkları yükleyin.
2. `npm run dev` komutu ile frontend ve express proxy'yi başlatın.
3. Java backend'i çalıştırmak için `/backend/java` dizinine gidin ve `mvn spring-boot:run` komutunu verin.
4. Tarayıcınızdan `http://localhost:3000` adresine erişin.

---
© 2026 Yusuf Tekmil - Tüm hakları saklıdır.
