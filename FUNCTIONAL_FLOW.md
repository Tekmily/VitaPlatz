# 📄 FUNCTIONAL_FLOW.md

## Uygulama İşleyişi ve Kullanıcı Akışları

VitaPlatz, spor odaklı bir sosyal ağ ve saha kiralama platformudur. Aşağıda ana kullanıcı senaryolarının teknik akışı açıklanmıştır.

### 1. Başlangıç ve Oturum Yönetimi
- **Aşılış**: Uygulama açıldığında `isAppLoading` state'i `true` olur ve `LoadingScreen` gösterilir.
- **Medya Hazırlığı**: `AppContext` içindeki `useEffect` bloğu, demo verileri (`DEMO_POSTS`, `DEMO_COURTS`) için dış API'lerden gerçekçi görseller ve videolar çeker (`hydrateAllMedia`).
- **Kimlik Doğrulama**: Kullanıcı giriş yapmamışsa `Auth` ekranı render edilir. Başarılı girişte `isAuthenticated` true olur ve `AppContent` yüklenir.

### 2. Gezinme (Navigation)
- **Sekme Değişimi**: Kullanıcı alt menüden (BottomNav) veya yan menüden (Sidebar) bir sekmeye tıkladığında `activeTab` güncellenir.
- **Animasyonlu Geçiş**: `App.tsx` içinde `motion.div` kullanılarak sekmeler arası yatay kaydırma animasyonu uygulanır.
- **Swipe**: Mobil cihazlarda kullanıcı ekranı sağa/sola kaydırarak sekmeler arasında geçiş yapabilir (`useSwipe` hook).

### 3. Saha Kiralama (Court Booking)
- **Seçim**: Kullanıcı `Courts` sekmesinden bir sahaya tıklar. `activeCourtId` set edilir ve `CourtDetailsModal` açılır.
- **Pozisyon Seçimi**: Kullanıcı bir pozisyona tıkladığında `PositionPopover` açılır.
- **Ödeme**: Kullanıcı pozisyon seçip "Onayla" dediğinde `bookCourt` fonksiyonu tetiklenir:
    1.  Bakiye kontrolü yapılır (`deductVtCoin`).
    2.  Bakiye yeterliyse bakiye düşülür ve işlem geçmişine eklenir.
    3.  `bookings` state'ine yeni rezervasyon eklenir.
    4.  Sistem üzerinden onay mesajı gönderilir.

### 4. Sosyal Etkileşim
- **Paylaşım**: `NewPostOverlay` üzerinden kullanıcı yazı veya medya paylaşabilir. Paylaşılan içerik global `posts` state'ine eklenir.
- **Takip**: Bir kullanıcı profilinde "Takip Et" butonuna tıklandığında `followUser` fonksiyonu çalışır ve `currentUser.following` dizisi güncellenir.
- **Mesajlaşma**: `sendMessage` fonksiyonu, hem normal kullanıcılar arası mesajlaşmayı hem de sistem bildirimlerini yönetir.

### 5. AI Scout (Yapay Zeka Analizi)
- Kullanıcı mesajlaşma ekranında `@scout` anahtar kelimesini kullandığında sistem bunu algılar ve yapay zeka analiz yanıtı üretir.
- `runScoutAnalysis` fonksiyonu, oyuncu performanslarını analiz etmek için kullanılır.
