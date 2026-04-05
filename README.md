# VitaPlatz - Spor ve Sosyal Ağ Uygulaması

Bu dokümantasyon, VitaPlatz uygulamasının çalışma mantığını, bileşenlerini ve kod yapısını detaylı bir şekilde Türkçe olarak açıklamaktadır.

## 1. Proje Yapısı ve Mimari

Uygulama, React ve Vite kullanılarak geliştirilmiş modern bir tek sayfa uygulamasıdır (SPA). Stil için Tailwind CSS, animasyonlar için Framer Motion (`motion/react`) kullanılmaktadır.

### Ana Dizin Yapısı
- `src/App.tsx`: Uygulamanın ana giriş noktasıdır. Yönlendirme (routing) işlemleri, sekmeler (tabs) ve modal/overlay yönetimini yapar.
- `src/context/AppContext.tsx`: Tüm uygulamanın global durumunu (state) yönetir. Kullanıcı oturumu, tema, aktif sekmeler ve bildirimler burada tutulur.
- `src/components/`: Uygulamanın tüm görsel bileşenlerini içerir.
- `src/lib/utils.ts`: Yardımcı fonksiyonları (örneğin Tailwind sınıflarını birleştiren `cn` fonksiyonu) içerir.
- `src/types.ts`: TypeScript tip tanımlamalarını ve demo verilerini içerir.
- `src/index.css`: Global CSS ayarları, Tailwind direktifleri ve tema değişkenlerini (light/dark mode) barındırır.

## 2. Kod İncelemesi ve Çalışma Mantığı

### App.tsx (Ana Bileşen)
`App.tsx`, uygulamanın iskeletini oluşturur. 
- `useAppContext` hook'u ile global durumları alır.
- `useSwipe` hook'u ile mobil cihazlarda ekranı sağa/sola kaydırarak sekmeler arası geçişi sağlar.
- `motion.div` kullanılarak sekmeler (`Feed`, `Explore`, `Reels`, `Live`, `Matches` vb.) yatay bir düzlemde yan yana dizilir. `activeTab` değerine göre `transform: translateX` uygulanarak ilgili sekme ekranda gösterilir.
- Admin panelleri (`AdminRefunds`, `AdminTransfer` vb.) de bu yatay düzleme sekme olarak eklenmiştir.

### AppContext.tsx (Global Durum Yönetimi)
- `useState` ile uygulamanın o anki durumu (aktif sekme, açık olan modal, giriş yapmış kullanıcı vb.) tutulur.
- `followUser`, `unfollowUser`, `savePost` gibi fonksiyonlar, kullanıcının etkileşimlerini simüle eder ve durumu günceller.
- `useEffect` ile tema değişikliği (`theme` state'i) dinlenir ve HTML `document.documentElement` sınıfına `dark` class'ı eklenip çıkarılarak tema uygulanır.

### Navigation.tsx (Gezinme Menüleri)
- `Sidebar`: Masaüstü görünümde solda yer alan ana menüdür. Kullanıcının rolüne (`isAdmin`) göre menü öğelerini filtreler.
- `BottomNav`: Mobil görünümde altta yer alan menüdür. Sadece temel sekmeleri gösterir.
- `Topbar`: Üst kısımdaki arama, bildirim ve mesaj butonlarını barındırır.

### Tema ve Stil Sistemi (index.css)
Uygulama, CSS değişkenleri kullanarak dinamik bir tema sistemine sahiptir.
- `:root` seçicisi altında açık tema renkleri (`--bg-primary: #e6ddc5;` - Koyu Bej) tanımlanmıştır.
- `.dark` sınıfı altında koyu tema renkleri (`--bg-primary: #121212;` - Koyu Gri) tanımlanmıştır.
- Tailwind yapılandırması (`@theme`) ile bu CSS değişkenleri Tailwind sınıflarına (`bg-bg-primary`, `text-text-primary`) dönüştürülmüştür. Bu sayede tüm bileşenler temaya otomatik uyum sağlar.

### Bileşenler (Components)
- **Feed.tsx**: Ana akış ekranı. Hikayeleri ve gönderileri listeler.
- **Explore.tsx**: Keşfet ekranı. İçeriklere tıklandığında ekranı kaplayan (`fixed inset-0`) bir modal içinde detayı gösterir.
- **Reels.tsx**: Dikey video akışı. Videolar `IntersectionObserver` ile ekrana girdiğinde otomatik oynatılır. Profil ve takip butonu sol alt köşeye sabitlenmiştir.
- **Live.tsx**: Canlı yayın ekranı. Sahte mesaj akışı ve izleyici sayısı animasyonları içerir. Kullanıcı profiline tıklandığında profil modalı açılır.
- **Matches.tsx**: Maç merkezi. Maç detayına tıklandığında `createPortal` kullanılarak modalın ana DOM ağacına (body) eklenmesi sağlanır. Bu sayede `App.tsx`'teki kaydırma (transform) animasyonundan etkilenmez ve ekranı tam kaplar.
- **AdminPanel.tsx**: Takım veya saha yöneticileri için özet istatistikleri ve hızlı eylem butonlarını gösterir.

## 3. Veri Akışı ve Etkileşim

1. **Kullanıcı Girişi**: `Auth.tsx` üzerinden yapılır. Başarılı girişte `AppContext`'teki `currentUser` ve `isAuthenticated` güncellenir.
2. **Gezinme**: Menülerden bir sekmeye tıklandığında `setActiveTab` çağrılır. `App.tsx`'teki `motion.div` yeni sekmeye kayar.
3. **Modallar**: Bir öğeye (örneğin bir maça) tıklandığında `setSelectedMatch` veya `setActiveOverlay` güncellenir. `AnimatePresence` ile modal ekrana animasyonlu bir şekilde girer.
4. **Tema Değişimi**: Ayarlar (`Settings.tsx`) üzerinden tema değiştirildiğinde, `AppContext`'teki `setTheme` çağrılır. Bu da `index.css`'teki `.dark` sınıfını tetikler ve tüm renkler anında değişir.

---
*Bu dokümantasyon, uygulamanın mevcut yapısını ve son yapılan UI/UX ve tema güncellemelerini yansıtacak şekilde hazırlanmıştır.*
