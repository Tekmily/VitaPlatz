# Proje Yapısı ve Mimari (Code Structure)

Bu doküman, uygulamanın genel klasör yapısını, modüllerin görevlerini ve mimari kararlarını açıklamaktadır.

## 1. Genel Mimari

Uygulama, **React** (Vite) kullanılarak geliştirilmiş bir Single Page Application (SPA) yapısındadır.
Backend olarak Express.js kullanılarak aynı proje içerisinde sunulmaktadır (`server.ts`).
Proje, modüler bir yapıya sahip olup, bileşenler (components), durum yönetimi (context), servisler (services) ve yardımcı fonksiyonlar (lib/hooks) olarak ayrılmıştır.

## 2. Klasör Yapısı

```
/
├── server.ts               # Express.js backend sunucusu (API ve Vite middleware)
├── vite.config.ts          # Vite yapılandırma dosyası
├── package.json            # Proje bağımlılıkları ve betikleri
├── src/                    # Frontend kaynak kodları
│   ├── App.tsx             # Ana uygulama bileşeni ve route/layout yönetimi
│   ├── main.tsx            # React uygulama giriş noktası
│   ├── index.css           # Global stiller (Tailwind CSS)
│   ├── types.ts            # TypeScript tip tanımlamaları ve mock veriler
│   ├── constants.ts        # Sabit değerler (örn. spor branşları, yapılandırmalar)
│   ├── components/         # Yeniden kullanılabilir UI bileşenleri
│   ├── context/            # React Context API ile global state yönetimi
│   ├── hooks/              # Özel (custom) React hook'ları
│   ├── lib/                # Yardımcı fonksiyonlar (utils, renk, güven puanı vb.)
│   ├── services/           # Dış API servisleri (video, resim vb.)
│   └── locales/            # Çoklu dil (i18n) destek dosyaları
```

## 3. Klasörlerin Görevleri

### `src/components/`
Tüm UI bileşenleri burada yer alır. Her bileşen kendi klasöründe, kendi stili ve mantığıyla birlikte bulunur.
Önemli alt klasörler:
- `Navigation/`: Sidebar, Topbar, BottomNav gibi yönlendirme bileşenleri.
- `Feed/`, `Explore/`, `Reels/`: İçerik akışı bileşenleri.
- `Auth/`: Kullanıcı giriş/kayıt işlemleri.
- `AdminPanels/`: Yönetici panelleri (SuperAdmin, BusinessAdmin vb.).
- `ui/`: Temel UI bileşenleri (butonlar, inputlar vb. - shadcn benzeri yapı).

### `src/context/`
Global durum yönetimi burada yapılır.
- `AppContext.tsx`: Kullanıcı oturumu, tema, dil, aktif sekmeler, modal durumları gibi tüm global state'leri barındırır.

### `src/hooks/`
Tekrar kullanılabilir React hook'ları.
- `useSwipe.ts`: Dokunmatik ekranlar için kaydırma (swipe) hareketlerini algılar.

### `src/lib/`
Uygulama genelinde kullanılan yardımcı fonksiyonlar.
- `utils.ts`: Tailwind class'larını birleştirmek için `cn` fonksiyonu.
- `colorUtils.ts`: Renk paleti oluşturma fonksiyonları.
- `trustUtils.ts`: Güven puanı hesaplama ve küfür filtresi.

### `src/services/`
Dış kaynaklarla iletişim kuran servisler.
- `videoService.ts`: Video ve görsel getirme işlemleri (Pexels API vb.).

## 4. Mimari Kararlar

- **State Management:** Redux yerine React Context API kullanılmıştır (`AppContext`). Bu, uygulamanın karmaşıklığını azaltır ve state'in merkezi bir yerden yönetilmesini sağlar.
- **Styling:** Tailwind CSS kullanılmıştır. Utility-first yaklaşımı ile hızlı ve tutarlı bir tasarım sağlanmıştır.
- **Routing:** React Router yerine, `AppContext` üzerinden `activeTab` ve `activeOverlay` gibi state'ler ile manuel bir routing/görünüm yönetimi yapılmıştır. Bu, SPA içinde daha hızlı geçişler ve özel animasyonlar sağlar.
- **Lazy Loading:** `App.tsx` içerisinde `React.lazy` ve `Suspense` kullanılarak bileşenler ihtiyaç anında yüklenir (Code Splitting). Bu, ilk yükleme süresini (TTI) önemli ölçüde azaltır.
- **Backend Entegrasyonu:** `server.ts` üzerinden Express.js ile API uç noktaları sunulur. Geliştirme ortamında Vite middleware olarak çalışır, production ortamında ise statik dosyaları sunar.
