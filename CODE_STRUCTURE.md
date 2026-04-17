# 📄 CODE_STRUCTURE.md

## Proje Mimarisi ve Klasör Yapısı

VitaPlatz uygulaması, modern standartlara uygun, modüler ve ölçeklenebilir bir **React + Vite** mimarisi üzerine kurgulanmıştır. Uygulama, tip güvenliği için **TypeScript** ve stil yönetimi için **Tailwind CSS** kullanmaktadır.

### 📂 Klasör Yapısı ve Görevleri

#### `src/`
Uygulamanın tüm kaynak kodlarının bulunduğu ana dizindir.

*   **`components/`**: Uygulamanın yapı taşlarını oluşturan UI bileşenleri.
    *   `Navigation/`: Sidebar, Topbar ve BottomNav gibi ana yönlendirme bileşenleri.
    *   `Feed/`, `Explore/`, `Reels/`, `Matches/`, `Courts/`: Ana sekme içerikleri.
    *   `ui/`: Buton, input, kart gibi atomik ve reusable bileşenler.
    *   `AdminPanels/`: Farklı kullanıcı rolleri için yönetim panelleri (SuperAdmin, BusinessAdmin).
*   **`context/`**: Uygulamanın global durum (state) yönetimi.
    *   `AppContext.tsx`: Kullanıcı oturumu, tema, dil ve veri akışını yöneten merkezi context.
*   **`services/`**: Dış dünya (API) ile olan iletişim.
    *   `videoService.ts`: Pexels, Pixabay ve TheSportsDB entegrasyonları.
    *   `encryptionService.ts`: RSA tabanlı veri şifreleme.
*   **`hooks/`**: Özel React hook'ları.
    *   `useSwipe.ts`: Dokunmatik cihazlar için kaydırma desteği.
*   **`lib/`**: Yardımcı kütüphaneler ve yardımcı fonksiyonlar.
    *   `utils.ts`: Tailwind class merge ve diğer utility fonksiyonlar.
    *   `colorUtils.ts`: Dinamik tema rengi üretimi (palette generation).
*   **`constants/`**: Sabit veriler.
    *   Spor dalları, dil dosyaları ve konfigürasyonlar.
*   **`types.ts`**: Tüm uygulamanın tip tanımları ve mock (demo) verileri.

### 🏗️ Genel Mimari Kararlar

1.  **Centralized State (Merkezi Durum)**: Uygulama verilerinin çoğu `AppContext` içinde tutulur. Bu, verilerin farklı ekranlar arasında senkronize kalmasını sağlar.
2.  **Lazy Loading (Dinamik Yükleme)**: `App.tsx` içinde tüm ana ekranlar `lazy` ve `Suspense` kullanılarak yüklenir. Bu, ilk yükleme hızını (FCP) optimize eder.
3.  **Responsive-First**: Tailwind CSS kullanılarak uygulama hem mobil hem de masaüstü cihazlar için optimize edilmiştir.
4.  **Security**: Hassas veriler backend'e gönderilmeden önce `encryptionService` aracılığıyla şifrelenir.
