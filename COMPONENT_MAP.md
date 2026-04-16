# Bileşen Haritası (Component Map)

Bu doküman, uygulamadaki ana bileşenleri, hiyerarşilerini ve görevlerini açıklamaktadır.

## 1. Kök Bileşenler

- **`App` (`src/App.tsx`)**: Uygulamanın ana konteyneri. Routing mantığını, overlay'leri ve genel layout'u (Sidebar, Topbar) yönetir.
- **`AppProvider` (`src/context/AppContext.tsx`)**: Tüm global state'i ve iş mantığını (business logic) barındıran Context Provider.

## 2. Layout ve Navigasyon Bileşenleri

- **`Navigation/`**
  - **`Sidebar`**: Masaüstü görünümde sol tarafta yer alan ana menü.
  - **`Topbar`**: Üst bilgi çubuğu (Logo, bildirimler, profil kısayolu).
  - **`BottomNav`**: Mobil görünümde alt tarafta yer alan ana menü.
- **`SidebarToggleButton`**: Sidebar'ı daraltıp genişletmeye yarayan buton.

## 3. Ana Sekme Bileşenleri (Tab Content)

Bu bileşenler `App.tsx` içinde `activeTab` state'ine göre render edilir.

- **`Feed`**: Ana sayfa akışı. Kullanıcıların gönderilerini listeler.
- **`Explore`**: Keşfet sayfası. Popüler içerikleri ve yeni kullanıcıları gösterir.
- **`Matches`**: Maçlar sayfası. Yaklaşan, canlı ve geçmiş maçları listeler.
- **`Courts`**: Kortlar sayfası. Harita veya liste görünümünde kortları gösterir.
- **`Clubs`**: Kulüpler sayfası. Kullanıcının takip ettiği veya katılabileceği kulüpleri listeler.
- **`Leaderboard`**: Liderlik tablosu. Kullanıcıların puanlarına göre sıralamasını gösterir.
- **`AIScout`**: Yapay zeka destekli yetenek analizi sayfası.

## 4. Overlay ve Modal Bileşenleri

Bu bileşenler ana ekranın üzerine açılır (`activeOverlay` veya `activeSheet` ile yönetilir).

- **`UserProfile`**: Kullanıcı profil detaylarını gösterir.
- **`ClubProfile`**: Kulüp detaylarını gösterir.
- **`Settings`**: Uygulama ayarları (Tema, Dil, Bildirimler vb.).
- **`Notifications`**: Bildirim listesini gösterir.
- **`MessageWindow`**: Birebir veya grup mesajlaşma penceresi.
- **`NewPostOverlay`**: Yeni gönderi oluşturma ekranı.
- **`CourtDetailsModal`**: Seçilen kortun detaylarını ve rezervasyon ekranını gösterir.
- **`MatchDetails`**: Seçilen maçın detaylarını gösterir.
- **`CommentsSheet`**: Gönderi yorumlarını gösteren alt çekmece.
- **`ShareSheet`**: İçerik paylaşma seçeneklerini gösteren alt çekmece.
- **`InsufficientBalanceModal`**: Bakiye yetersiz olduğunda çıkan uyarı modalı.

## 5. Alt Bileşenler (Sub-components)

- **`Feed/`**
  - **`PostCard`**: Tek bir gönderiyi gösteren kart bileşeni.
  - **`StoryViewer`**: Hikayeleri gösteren bileşen.
- **`Matches/`**
  - **`MatchCard`**: Tek bir maçı özetleyen kart bileşeni.
- **`Courts/`**
  - **`CourtCard`**: Kort bilgilerini özetleyen kart bileşeni.
- **`PlayerCard`**: Kullanıcıları listelerken kullanılan küçük profil kartı.

## 6. Yönetici Bileşenleri (Admin Panels)

- **`AdminPanels/`**
  - **`SuperAdminPanel`**: En üst düzey sistem yöneticisi paneli.
  - **`BusinessAdminPanel`**: İşletme (Kort sahibi) yöneticisi paneli.
  - **`MediaPanel`**: Medya yönetimi paneli.
- **`PlatzAdmin/`**: Özel yönetim işlemleri (İadeler, Transferler, Reklamlar vb.).

## 7. Ortak/UI Bileşenleri (`src/components/ui/`)

- **`Toast`**: Kısa süreli bildirim mesajları gösterir.
- **`LoadingScreen`**: Uygulama ilk açılırken veya veri yüklenirken gösterilen ekran.
- **`GridSkeleton`, `FeedSkeleton`**: Veri yüklenirken gösterilen iskelet (placeholder) ekranlar.
