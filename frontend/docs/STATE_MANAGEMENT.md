# 📄 STATE_MANAGEMENT.md

## State Yapısı ve Veri Akışı

Uygulama, veri yönetimini merkezi bir yapıda tutmak için React Context API'yi kullanmaktadır.

### 🧠 AppContext (`src/context/AppContext.tsx`)

Uygulamanın kalbi olan bu context, aşağıdaki ana kategorilerdeki verileri yönetir:

#### 1. Kimlik ve Profil (Auth & User)
- `isAuthenticated`: Oturum durumu.
- `currentUser`: Giriş yapmış olan kullanıcının tüm verileri (`User` interface).
- `updateCurrentUser`: Profil güncellemeleri için yardımcı fonksiyon.

#### 2. Görünüm ve Navigasyon (UI State)
- `activeTab`: Mevcut ana ekran (0: Feed, 1: Explore vb.).
- `activeOverlay`: Tam ekran modallar (örn: `profile`, `settings`).
- `activeSheet`: Alttan açılan menüler (örn: `comments`).
- `settings`: Tema (koyu/açık), animasyonlar, bildirim tercihleri.

#### 3. Dinamik Veriler (Entity Data)
- `posts`: Sosyal akış verileri.
- `courts`: Saha ve kort verileri.
- `matches`: Canlı skor ve maç verileri.
- `bookings`: Aktif ve geçmiş rezervasyonlar.
- `messages`: Sohbet geçmişi.

#### 4. Cüzdan ve İşlemler (VTCoin)
- `VtCoinBalance`: Kullanıcının mevcut bakiyesi.
- `deductVtCoin`: Harcama yapma ve bakiye kontrolü.
- `transactions`: Para giriş/çıkış geçmişi.

### 🔄 Veri Akış Modeli

1.  **Action (Eylem)**: Kullanıcı bir etkileşimde bulunur (örn: "Maçı Beğen").
2.  **Service Call (İsteğe Bağlı)**: Gerekliyse dış API çağrılır.
3.  **State Update**: Context içindeki setter fonksiyonu çağrılır.
4.  **Re-render**: Context'e abone olan tüm bileşenler güncellenmiş veriyle tekrar render olur.

### 🛠️ Optimizasyonlar
- `Hydration`: Uygulama açılışında demo veriler asenkron olarak zenginleştirilir (media fetching).
- `Local Storage`: Bazı ayarlar ve oturum bilgileri tarayıcıda kalıcı hale getirilebilir (gelecek geliştirme).
