# VitaPlatz - Sports Network

VitaPlatz, sporcuların, takımların, saha sahiplerinin ve spor tutkunlarının bir araya geldiği, etkileşimde bulunduğu ve organizasyonlar düzenlediği kapsamlı bir sosyal ağ ve yönetim platformudur.

---

## 🔍 Project Audit Summary

**Projede Neler İncelendi:**
Projenin tüm frontend ve backend kodları, state yönetim mekanizmaları, servis katmanları, hook'lar ve yardımcı fonksiyonlar (utils) satır satır incelenmiştir.

**Hangi Dosyalar Kontrol Edildi:**
- `src/context/AppContext.tsx` (Global State)
- `src/components/Navigation/*` (Sidebar, Topbar, BottomNav)
- `src/components/Feed/*` (Feed, PostCard)
- `src/components/UserProfile/*` (UserProfile, Settings)
- `src/components/Clubs/*` (Clubs, ClubProfile, ClubChemistryMeter)
- `src/services/videoService.ts` (API Servisleri)
- `src/hooks/useSwipe.ts` (Custom Hooks)
- `src/lib/utils.ts` (Yardımcı Fonksiyonlar)
- `server.ts` (Backend)
- `src/types.ts` ve `src/constants.ts` (Veri Modelleri ve Sabitler)

**Hangi Sorun Kategorileri Tarandı:**
- Ölü kodlar (Dead code) ve kullanılmayan importlar.
- İsimlendirme tutarsızlıkları (Özellikle "Team" vs "Club" karmaşası).
- Performans sorunları (Gereksiz render'lar, optimize edilmemiş fonksiyonlar).
- Eksik veya yetersiz dokümantasyon.
- TypeScript tip hataları ve eksik tanımlamalar.

---

## 🛠 Refactor Summary

**Hangi Kodlar Temizlendi:**
- Eski ve kullanılmayan "Team" tabanlı bileşenler (`TeamProfile`, `TeamChemistry`, `Teams`) projeden tamamen kaldırıldı.

**Hangi Gereksiz Yapılar Kaldırıldı:**
- Kullanılmayan importlar ve ölü state tanımlamaları temizlendi.
- `UserProfile.tsx` içindeki hatalı prop atamaları (`activeProfileTab` hatası) düzeltildi.

**Hangi Performans İyileştirmeleri Yapıldı:**
- `Feed.tsx` içindeki `sortedPosts` hesaplaması `useMemo` ile sarmalanarak gereksiz hesaplamaların önüne geçildi.
- `PostCard` bileşeni `React.memo` ile sarmalanarak sadece propları değiştiğinde render edilmesi sağlandı.
- `PostCard` içindeki `fireCountBase` hesaplaması `useMemo` ile optimize edildi.

**Hangi Dosyalarda Düzenleme Yapıldı:**
- `App.tsx`, `AppContext.tsx`, `Clubs.tsx`, `ClubProfile.tsx`, `ClubChemistryMeter.tsx`, `Navigation.tsx`, `UserProfile.tsx`, `Feed.tsx`, `types.ts`, `server.ts`, `videoService.ts`, `useSwipe.ts`, `utils.ts`.

---

## 📚 Documentation Summary

**Hangi Dosyalara Açıklama Eklendi:**
Projenin belkemiğini oluşturan tüm ana dosyalara (Context, Feed, Navigation, Profile, Services, Hooks, Utils, Backend) detaylı açıklamalar eklendi.

**Hangi Component ve Kod Blokları Belgelendi:**
- **Componentler:** `Sidebar`, `BottomNav`, `Topbar`, `Feed`, `PostCard`, `UserProfile`, `Clubs`, `ClubChemistryMeter`.
- **Servisler:** `getVideo`, `getShortVideo`, `getImage`, `getTeamLogo`.
- **Hook'lar:** `useSwipe` içindeki event dinleyicileri ve mantıksal bloklar.
- **Utils:** `cn`, `formatCurrency`, `formatNumber`, `isVideoUrl`.
- **Backend:** `server.ts` içindeki RSA şifreleme, API route'ları ve Vite middleware yapıları.

**Açıklama Formatı Nasıl Uygulandı:**
Her dosyanın, bileşenin ve önemli kod bloğunun üstüne standart bir formatta yorumlar eklendi:
- **PURPOSE:** Bu yapı ne işe yarıyor?
- **WHY:** Neden bu yapıya ihtiyaç duyuldu?
- **HOW:** Nasıl çalışıyor, hangi mantığı kullanıyor?
- **CONTEXT:** Sistemin neresinde, hangi durumda kullanılıyor?

---

## 🏗 Architecture Notes

**Projenin Genel Yapısı:**
Uygulama, React (Vite) tabanlı bir Single Page Application (SPA) mimarisine sahiptir. Backend tarafında Express.js kullanılarak API uç noktaları ve statik dosya sunumu sağlanmaktadır.

**Önemli Klasörler:**
- `src/components/`: Kullanıcı arayüzü bileşenleri.
- `src/context/`: `AppContext.tsx` ile global state yönetimi.
- `src/services/`: Dış API'lerle iletişim (Pexels, Pixabay).
- `src/hooks/`: Tekrar kullanılabilir React hook'ları (`useSwipe`).
- `src/lib/`: Yardımcı fonksiyonlar (`utils.ts`).

**Veri Akışı ve Ana Sistem Mantığı:**
- Veri akışı `AppContext` üzerinden merkezi olarak sağlanır.
- Bileşenler `useAppContext` hook'u ile global state'e erişir ve günceller.
- Sayfa geçişleri React Router yerine `activeTab` ve `activeOverlay` state'leri ile yönetilir, bu da SPA içinde daha hızlı ve animasyonlu geçişler sağlar.
- Medya içerikleri `videoService.ts` üzerinden çekilir ve fallback mekanizmaları ile kesintisiz bir deneyim sunulur.

---

## 📝 File Change Log

- **`src/context/AppContext.tsx`**: "Team" terminolojisi "Club" olarak değiştirildi (`activeTeamId` -> `activeClubId`, `followTeam` -> `followClub` vb.). Dosya başına ve interface'e dokümantasyon eklendi.
- **`src/App.tsx`**: Lazy loading importları ve routing mantığı "Club" yapısına göre güncellendi.
- **`src/components/Clubs/*`**: `Teams` bileşenleri `Clubs` olarak yeniden adlandırıldı ve içerikleri güncellendi. Dokümantasyon eklendi.
- **`src/components/Navigation/Navigation.tsx`**: Menü etiketleri güncellendi. `Sidebar`, `BottomNav` ve `Topbar` bileşenlerine detaylı dokümantasyon eklendi.
- **`src/components/Feed/Feed.tsx`**: `Feed` ve `PostCard` bileşenlerine, ayrıca `sortedPosts` gibi önemli mantıksal bloklara dokümantasyon eklendi.
- **`src/components/UserProfile/UserProfile.tsx`**: `activeProfileTab` hatası düzeltildi. Bileşen ve `editData` state'i dokümante edildi.
- **`server.ts`**: RSA şifreleme, API endpoint'leri ve Vite middleware blokları dokümante edildi.
- **`src/services/videoService.ts`**: API çağrıları, fallback mekanizmaları ve fonksiyon amaçları dokümante edildi.
- **`src/hooks/useSwipe.ts`**: Kaydırma (swipe) mantığı, scroll kontrolü ve event listener'lar dokümante edildi.
- **`src/lib/utils.ts`**: Yardımcı fonksiyonların (`cn`, `formatNumber` vb.) amaçları ve çalışma mantıkları dokümante edildi.

---

## ⚠️ Remaining Issues / Recommendations

**Hala Geliştirilmesi Gereken Yerler:**
- `UserProfile.tsx` dosyası çok büyük (1500+ satır). SRP (Tek Sorumluluk Prensibi) gereği alt bileşenlere (örn: `UserSettings`, `UserActivity`) bölünmelidir.
- `AppContext.tsx` dosyası çok fazla state barındırıyor. Performans ve yönetilebilirlik için state'ler mantıksal parçalara (örn: `AuthContext`, `UIContext`, `DataContext`) ayrılabilir.

**İleri Aşamada Yapılabilecek İyileştirmeler:**
- Gerçek bir veritabanı (Firebase, PostgreSQL vb.) entegrasyonu yapılarak mock verilerden (`DEMO_USERS`, `DEMO_POSTS`) kurtulunmalıdır.
- React Query (`@tanstack/react-query`) kullanımı daha da yaygınlaştırılarak veri önbellekleme (caching) stratejileri geliştirilebilir.

**Riskli veya Dikkat Edilmesi Gereken Alanlar:**
- `server.ts` içindeki RSA Private Key şu an kod içinde oluşturuluyor. Production ortamında bu anahtarların güvenli bir Key Management System (KMS) veya environment variables üzerinden yönetilmesi kritik önem taşır.
- `useSwipe` hook'u karmaşık DOM yapılarında (iç içe scrollable alanlar) beklenmedik davranışlar sergileyebilir, test kapsamı genişletilmelidir.
