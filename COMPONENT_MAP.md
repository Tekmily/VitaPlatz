# 📄 COMPONENT_MAP.md

## Bileşen İlişkileri ve Görev Dağılımı

Uygulama, hiyerarşik bir bileşen yapısına sahiptir. `App.tsx` merkezi bir orkestratör görevi görür.

### 🔝 Üst Seviye Bileşenler (Container Components)

-   **`App`**: Temel sarmalayıcı. `AppProvider`'ı başlatır.
-   **`AppContent`**: Global state'e (Context) bağlı ana içerik yöneticisi.
-   **`LoadingScreen`**: Uygulama açılış animasyonu.

### 🧭 Navigasyon Grubu

-   **`Sidebar`**: Masaüstü ana menüsü.
-   **`Topbar`**: Bildirimler, arama ve ayarlar ikonlarını barındıran üst bar.
-   **`BottomNav`**: Mobil ana menü.
-   **`SidebarToggleButton`**: Sidebar'ı daraltıp genişleten dinamik buton.

### 📦 Sekme Bileşenleri (Tab Screens)

-   **`Feed`**: Kullanıcı gönderileri ve hikayelerin listelendiği ana akış.
-   **`Explore`**: Spor branşlarına göre kategorize edilmiş keşfet sayfası.
-   **`Reels`**: Tam ekran dikey video akışı.
-   **`Live`**: Canlı yayınların izlendiği ekran.
-   **`Matches`**: Canlı skorlar ve yaklaşan maçlar.
-   **`Courts`**: Harita veya liste görünümünde spor sahaları.
-   **`Clubs`**: Takımlar ve kulüplerin keşfedildiği alan.
-   **`Leaderboard`**: XP ve rütbe bazlı sıralama.
-   **`Payment`**: Cüzdan yönetimi ve işlem geçmişi.

### 🖼️ Modal ve Overlay Bileşenleri

-   **`UserProfile`**: Kullanıcı detayları ve ayarları.
-   **`MatchDetails`**: Maç skorları, kadrolar ve tahminler.
-   **`CourtDetailsModal`**: Saha detayları ve rezervasyon sihirbazı.
-   **`AIScout`**: Yapay zeka analiz arayüzü.
-   **`Notifications`**: Bildirim merkezi.
-   **`MessageWindow`**: Sohbet arayüzü.

### 🛠️ Ortak UI Bileşenleri (Shared Assets)

-   **`Toast`**: Global bildirim mesajları.
-   **`GridSkeleton`**: Yükleme durumları için ızgara iskeleti.
-   **`VideoPlayer / MediaPlayer`**: Medya oynatma kontrolcüleri.
