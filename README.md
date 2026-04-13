# VitaPlatz - Sports Network

VitaPlatz, sporcuların, takımların, saha sahiplerinin ve spor tutkunlarının bir araya geldiği, etkileşimde bulunduğu ve organizasyonlar düzenlediği kapsamlı bir sosyal ağ ve yönetim platformudur.

## 🚀 Uygulamanın İçeriği ve Çalışma Mantığı

Uygulama, modern bir sosyal medya deneyimini spor odaklı özelliklerle birleştirir. Temel olarak şu modüllerden oluşur:

### 1. Sosyal Akış (Feed) & İçerik Üretimi
- Kullanıcılar metin, fotoğraf ve video (Reels) paylaşabilir.
- Hikayeler (Stories) ve Canlı Yayın (Live Stream) özellikleri mevcuttur.
- Gönderiler beğenilebilir, yorum yapılabilir, kaydedilebilir ve yeniden paylaşılabilir (Repost).
- **AI Scout:** Kullanıcıların paylaştığı videolar yapay zeka ile analiz edilerek yetenek puanları (hız, şut, pas vb.) hesaplanır.

### 2. Maç Merkezi (Match Center)
- Yaklaşan, canlı ve bitmiş maçların takibi.
- Kullanıcılar maç sonuçlarını tahmin edebilir ve doğru tahminlerden XP (deneyim puanı) kazanabilir.
- Maç detaylarında kadrolar, istatistikler, yorumlar ve canlı anlatım bulunur.

### 3. Saha Kiralama (Courts)
- Harita (Leaflet) veya liste görünümü üzerinden spor sahaları keşfedilebilir.
- Sahaların doluluk durumları, fiyatları ve özellikleri incelenebilir.
- Kullanıcılar kendi adlarına veya arkadaşları (Mate Groups) adına saha kiralayabilir.
- Ödemeler uygulama içi sanal para birimi olan **VtCoin** ile yapılır.

### 4. Takımlar ve Fan Hub (Teams & FanHub)
- Kullanıcılar takımlara katılabilir veya kendi takımlarını kurabilir.
- Takım içi iletişim, maç organizasyonları ve istatistik takibi yapılabilir.
- FanHub üzerinden taraftarlar takımlarını destekleyebilir, tartışmalara katılabilir.

### 5. Kullanıcı Profili ve Oyunlaştırma (Gamification)
- Her kullanıcının bir seviyesi ve XP'si vardır. Etkileşimler (tahmin, paylaşım, sağlık verisi senkronizasyonu) XP kazandırır.
- Sağlık verileri (adım, kalori) senkronize edilebilir.
- Kullanıcılar profillerini özelleştirebilir, tema rengini (Accent Color) değiştirebilir.
- **Geri Bildirim Sistemi:** Kullanıcılar ayarlar üzerinden deneyimlerini, geliştirme isteklerini veya hataları bildirebilir.

### 6. Yönetici Paneli (Admin)
- İadeler, transferler, harcamalar, reklamlar ve incelemeler için özel yönetim ekranları bulunur.

---

## ⚙️ Çalışma Mantığı ve Veri Akışı

Uygulama, **React** tabanlı bir Single Page Application (SPA) mimarisiyle çalışır.

1.  **Global State Yönetimi (`AppContext`):**
    - Uygulamanın kalbi `src/context/AppContext.tsx` dosyasıdır.
    - Kullanıcı oturum bilgileri, tema ayarları, dil tercihleri, aktif bildirimler ve tüm uygulama içi geçişler (overlay/sheet) burada tutulur.
    - Tüm bileşenler, ihtiyaç duydukları verilere `useAppContext` hook'u ile erişir.

2.  **Bileşen Yapısı ve Navigasyon:**
    - `App.tsx`, uygulamanın ana giriş noktasıdır.
    - `Sidebar`, `Topbar` ve `BottomNav` bileşenleri ile kullanıcı navigasyonu sağlanır.
    - `activeOverlay` ve `activeSheet` state'leri, modal pencerelerin (Settings, Feedback, Profile, vb.) hangi sırada ve nasıl gösterileceğini kontrol eder.

3.  **Veri Fetching ve API Entegrasyonu:**
    - `src/services/` klasörü dış API'lerle (Pexels, Pixabay, vb.) iletişimi yönetir.
    - `videoService.ts` ve `imageApi.ts`, medya içeriklerini çekerken hata yönetimi ve fallback (yedek) mekanizmalarını (API başarısız olursa Picsum'a yönlendirme) uygular.
    - Veri istekleri `React.lazy` ve `Suspense` ile optimize edilerek, sadece ihtiyaç duyulan bileşenlerin yüklenmesi sağlanır.

4.  **Performans ve Optimizasyon:**
    - **Skeleton Screens:** Veri yüklenirken kullanıcıya boş ekran yerine iskelet yapılar (`FeedSkeleton`, `GridSkeleton`) gösterilerek algılanan performans artırılır.
    - **Virtualization:** `react-window` ile uzun listeler sanallaştırılarak bellek kullanımı minimize edilir.
    - **Memoization:** `React.memo` ile gereksiz bileşen render'ları engellenir.

---

## 📦 Kullanılan Bağımlılıklar (Dependencies) ve NPM Paketleri

### Temel Teknolojiler
- **React (`^19.0.0`) & React DOM:** Kullanıcı arayüzü kütüphanesi.
- **Vite (`^6.2.0`):** Hızlı geliştirme ve derleme aracı.
- **TypeScript (`~5.8.2`):** Statik tip denetimi.
- **Tailwind CSS (`^4.1.14`):** Utility-first CSS framework'ü.

### UI & Animasyon
- **motion (`^12.23.24`) / framer-motion:** Akıcı animasyonlar.
- **lucide-react (`^0.546.0`):** İkon seti.
- **clsx (`^2.1.1`) & tailwind-merge (`^3.5.0`):** Dinamik CSS sınıfları için.

### Harita ve Veri Görselleştirme
- **leaflet (`^1.9.4`) & react-leaflet (`^5.0.0`):** Etkileşimli harita.
- **recharts (`^3.8.1`):** Grafiksel veri gösterimi.

### Medya ve İçerik
- **react-player (`^3.4.0`):** Video oynatıcı.
- **react-markdown (`^10.1.0`):** Markdown render.
- **screenfull (`^6.0.2`):** Tam ekran modu.

### Veri Yönetimi ve Araçlar
- **@tanstack/react-query (`^5.99.0`):** Veri önbellekleme ve senkronizasyon.
- **date-fns (`^4.1.0`):** Tarih işlemleri.
- **lodash (`^4.18.1`):** Yardımcı fonksiyonlar.
- **jsencrypt (`^3.5.4`):** Şifreleme işlemleri.

### Performans Optimizasyonu
- **react-window (`^2.2.7`) & react-virtualized-auto-sizer (`^2.0.3`):** Liste sanallaştırma.

### Backend (Geliştirme Ortamı)
- **express (`^4.22.1`):** Geliştirme sunucusu.
- **tsx (`^4.21.0`):** TypeScript çalıştırma.
- **dotenv (`^17.2.3`):** Çevresel değişken yönetimi.
- **@google/genai (`^1.29.0`):** Gemini AI entegrasyonu.

---

## 🎨 Tasarım ve Mimari Kararlar

1. **Context API:** Global state yönetimi için merkezi yapı.
2. **Code Splitting:** Performans için `React.lazy` ve `Suspense`.
3. **Skeleton Loading:** Kullanıcı deneyimi için iskelet ekranlar.
4. **Dinamik Tema:** Kullanıcı bazlı vurgu rengi (Accent Color) özelleştirmesi.
5. **Responsive Tasarım:** Mobil öncelikli Tailwind CSS yapısı.
6. **Fallback Mekanizmaları:** Dış API hatalarına karşı dayanıklılık.
