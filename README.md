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

## 📦 Kullanılan Bağımlılıklar (Dependencies) ve NPM Paketleri

Proje, modern web teknolojileri ve React ekosistemi üzerine inşa edilmiştir.

### Temel Teknolojiler
- **React (`^19.0.0`) & React DOM:** Kullanıcı arayüzü kütüphanesi.
- **Vite (`^6.2.0`):** Hızlı geliştirme ve derleme aracı.
- **TypeScript (`~5.8.2`):** Statik tip denetimi ile güvenli kod yazımı.
- **Tailwind CSS (`^4.1.14`):** Utility-first CSS framework'ü ile hızlı ve tutarlı tasarım.

### UI & Animasyon
- **motion (`^12.23.24`) / framer-motion:** Akıcı ve karmaşık sayfa/bileşen animasyonları için.
- **lucide-react (`^0.546.0`):** Modern ve özelleştirilebilir ikon seti.
- **clsx (`^2.1.1`) & tailwind-merge (`^3.5.0`):** Dinamik CSS sınıflarını (class) güvenli bir şekilde birleştirmek için (`cn` utility fonksiyonunda kullanılır).

### Harita ve Veri Görselleştirme
- **leaflet (`^1.9.4`) & react-leaflet (`^5.0.0`):** Saha kiralama modülündeki etkileşimli harita görünümü için.
- **recharts (`^3.8.1`):** Profil ve takım istatistiklerinin, admin paneli verilerinin grafiksel gösterimi için.

### Medya ve İçerik
- **react-player (`^3.4.0`):** Reels ve normal video içeriklerinin oynatılması için.
- **react-markdown (`^10.1.0`):** Zengin metin içeriklerinin (özellikle AI yanıtları veya uzun açıklamalar) render edilmesi için.
- **screenfull (`^6.0.2`):** Video ve canlı yayınlarda tam ekran deneyimi için.

### Veri Yönetimi ve Araçlar
- **@tanstack/react-query (`^5.99.0`):** API istekleri, veri önbellekleme (caching) ve senkronizasyon için (gelecekteki backend entegrasyonuna hazırlık).
- **date-fns (`^4.1.0`):** Tarih ve saat formatlama, hesaplama işlemleri için.
- **lodash (`^4.18.1`):** Veri manipülasyonu ve yardımcı fonksiyonlar için.
- **jsencrypt (`^3.5.4`):** Şifreleme işlemleri (özellikle ödeme ve cüzdan güvenliği simülasyonu) için.

### Performans Optimizasyonu
- **react-window (`^2.2.7`) & react-virtualized-auto-sizer (`^2.0.3`):** Uzun listelerin (feed, leaderboard vb.) sadece ekranda görünen kısımlarını render ederek performansı artırmak (virtualization) için.

### Backend (Geliştirme Ortamı)
- **express (`^4.22.1`):** Geliştirme sunucusu ve API endpoint'leri için.
- **tsx (`^4.21.0`):** TypeScript dosyalarını doğrudan çalıştırmak için.
- **dotenv (`^17.2.3`):** Çevresel değişkenlerin (API anahtarları vb.) yönetimi için.
- **@google/genai (`^1.29.0`):** Gemini AI entegrasyonu (AI Scout ve akıllı asistan özellikleri) için.

---

## 🎨 Tasarım ve Mimari Kararlar

1. **Context API:** Uygulamanın global state'i (kullanıcı oturumu, tema rengi, dil, bildirimler, sepet/rezervasyonlar) `AppContext` üzerinden yönetilir.
2. **Code Splitting:** Performansı artırmak için ana sayfalar (`Feed`, `Explore`, `Matches`, `Courts` vb.) `React.lazy` ve `Suspense` kullanılarak sadece ihtiyaç duyulduğunda yüklenir.
3. **Skeleton Loading:** Veri yüklenirken kullanıcı deneyimini iyileştirmek için özel iskelet ekranlar (Skeleton Screens) tasarlanmıştır.
4. **Dinamik Tema (Accent Color):** Kullanıcılar profillerinden bir vurgu rengi seçebilir. Bu renk, CSS değişkenleri ve inline stiller aracılığıyla tüm uygulamaya anında yansır.
5. **Responsive Tasarım:** Tailwind CSS kullanılarak mobil öncelikli (mobile-first) ve tüm ekran boyutlarına uyumlu bir yapı kurulmuştur. Mobil cihazlarda alt navigasyon barı, masaüstünde ise yan menü (sidebar) kullanılır.
6. **Fallback Mekanizmaları:** Dış API'lere (Pexels, Pixabay) yapılan isteklerde hata oluşması durumunda uygulamanın çökmemesi için `picsum.photos` gibi güvenilir yedek (fallback) sistemler entegre edilmiştir.
