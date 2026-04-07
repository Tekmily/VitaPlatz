# Vitaplatz - Kapsamlı Spor ve Sosyal Platformu
## Uzman Analizi ve Geliştirici Dokümantasyonu

Bu doküman, Vitaplatz uygulamasının mimari yapısını, bileşen (component) hiyerarşisini, state yönetimini ve son kullanıcıdan gizlenmiş teknik detayları bir "Kıdemli Frontend Mimarı" (Senior Frontend Architect) gözünden adım adım incelemektedir.

---

## 🏗 1. Mimari Kararlar ve Teknoloji Yığını

Uygulama, modern web standartlarına uygun olarak inşa edilmiştir:
- **Core:** React 18 (Functional Components & Hooks)
- **Build Tool:** Vite (Hızlı HMR ve optimize edilmiş build)
- **Styling:** Tailwind CSS (Utility-first yaklaşım, özel yapılandırılmış tema renkleri: `bg-primary`, `lime-primary`)
- **Animasyon:** Framer Motion (`motion/react` - Sayfa geçişleri, modal açılışları ve mikro etkileşimler)
- **İkonografi:** Lucide React (Vektörel, hafif ve tutarlı ikon seti)

---

## 🧩 2. Çekirdek Bileşenler ve Kod Akışı (Adım Adım Analiz)

Uygulama, modüler bir yapıda tasarlanmış olup her bir bileşen kendi iş mantığını (business logic) ve UI durumunu (UI state) yönetir.

### 🔐 A. Kimlik Doğrulama ve Karşılama: `Auth.tsx`
Bu bileşen sadece bir giriş ekranı değil, aynı zamanda uygulamanın "State Machine" (Durum Makinesi) mantığıyla çalışan en kompleks yapılarından biridir.

* **Splash Screen (Açılış Ekranı) Mantığı:**
  - `const [showSplash, setShowSplash] = useState(true);` ile başlar.
  - `useEffect` içerisinde 2 saniyelik bir `setTimeout` çalışır. Bu süre zarfında Framer Motion ile logonun büyüme (`scale`) ve yükleme barının dolma animasyonu gösterilir. Süre bitiminde `clearTimeout` ile memory leak (bellek sızıntısı) önlenir ve giriş ekranına geçilir.
* **Çoklu Adım (Multi-step) Kayıt Akışı:**
  - `const [step, setStep] = useState<'login' | 'register-1' | 'register-2' | 'register-3'>('login');`
  - Kullanıcı kayıt olurken tek bir devasa form görmek yerine, bilişsel yükü (cognitive load) azaltmak için 3 aşamalı bir akışa sokulur.
  - `AnimatePresence mode="wait"` kullanılarak, bir adım (örneğin register-1) DOM'dan silinirken çıkış animasyonu (`exit={{ opacity: 0, x: -20 }}`) tamamlanana kadar beklenir, ardından yeni adım render edilir.
* **Rol Bazlı Test Hesapları (Hidden Feature):**
  - `handleLogin` fonksiyonu içerisinde statik bir kimlik doğrulama simülasyonu vardır. `admin`, `owner`, `user` ve `yusuftekmil` hesapları, sisteme farklı yetki seviyeleriyle giriş yapılmasını sağlar. Bu, backend entegrasyonu öncesi frontend'in tüm senaryoları test edebilmesi için tasarlanmış gizli bir özelliktir.

### 🌍 B. Keşfet Ekranı: `Explore.tsx`
Bu bileşen, yüksek performanslı veri listeleme ve DOM dışı (out-of-DOM) render tekniklerini barındırır.

* **Dinamik Filtreleme:**
  - `const [selectedTag, setSelectedTag] = useState<string | null>(null);`
  - Kullanıcı üstteki hashtag'lere (örn: #football) tıkladığında, `filteredImages` dizisi anında güncellenir.
* **Masonry (Tuğla) Görünümü Simülasyonu:**
  - Grid yapısı içerisinde `i % 5 === 0 ? 'col-span-2 row-span-2' : ''` mantığı kullanılarak, her 5 fotoğraftan birinin grid içinde 2 kat daha büyük yer kaplaması sağlanır. Bu, standart sıkıcı kare dizilimleri yerine dinamik bir "Pinterest" vari görünüm sunar.
* **React Portal ile Modal Yönetimi (Kritik Detay):**
  - `createPortal(..., document.body)`
  - Bir görsele tıklandığında açılan detay modali, `Explore` bileşeninin DOM hiyerarşisi içinde render edilmez. Doğrudan `<body>` etiketinin sonuna eklenir.
  - *Neden?* Çünkü CSS `overflow: hidden`, `z-index` veya `transform` gibi özellikler, iç içe geçmiş div'lerde modalın üstte görünmesini engelleyebilir. Portal kullanımı, modalın her zaman en üstte (z-[100]) ve ekranı tam kaplayacak şekilde sorunsuz çalışmasını garanti eder.
* **Event Bubbling Kontrolü:**
  - Modal içindeki beyaz karta tıklandığında modalın kapanmaması için `onClick={(e) => e.stopPropagation()}` kullanılmıştır. Sadece arka plan siyah alana tıklandığında `setSelectedImage(null)` tetiklenir.

### ⚽ C. Maç Merkezi: `Matches.tsx` ve `MatchDetails.tsx`
Gerçek zamanlı veri akışını simüle eden, filtreleme ve detaylandırma bileşenidir.

* **Tam Genişlik (Full-Width) Tasarımı:**
  - Ana kapsayıcı `w-full` olarak ayarlanmıştır. Bu sayede ekranın sağ ve sol boşlukları sıfırlanarak, geniş ekranlarda verinin tüm alana yayılması sağlanır.
* **Durum (Status) Filtrelemesi:**
  - `filter` state'i ('all', 'live', 'upcoming') ile maçlar anlık olarak filtrelenir.
* **Canlı Maç İndikatörü (Live Pulse):**
  - Maç durumu 'live' ise, kırmızı bir nokta ve yanıp sönme efekti (`live-pulse` CSS class'ı) devreye girer. Bu, kullanıcının dikkatini anında canlı maçlara çeker.
* **Kapsamlı İstatistik Kartları (StatCard):**
  - Üst kısımda yer alan 4'lü istatistik grid'i, uygulamanın genel durumunu özetler. Her bir kart, Lucide ikonları ve dinamik renk prop'ları ile beslenir.

### 📱 D. Akış (Feed) ve Profil (Profile) Ekranları
* **Feed.tsx:** Sosyal medya akışını temsil eder. Gönderiler (posts), kullanıcı etkileşimleri (beğeni, yorum) ve paylaşım zamanları burada listelenir.
* **Profile.tsx:** Kullanıcının kişisel istatistiklerini, rozetlerini (badges) ve geçmiş gönderilerini barındırır. Rol bazlı (admin, pro athlete vb.) özel etiketler burada dinamik olarak render edilir.

### 🛠 E. Global State ve Araçlar (Context & Utils)
* **`AppContext.tsx` (Global State):**
  - Uygulamanın kalbidir. `currentUser`, `isAuthenticated`, `activeMatchId` gibi tüm bileşenlerin ihtiyaç duyduğu veriler burada tutulur.
  - **Toast Sistemi:** `showToast` fonksiyonu, ekranda 3 saniye görünüp kaybolan bildirimler üretir. `setTimeout` ile kendi kendini temizleyen bir yapıya sahiptir.
  - **i18n (Çoklu Dil) Simülasyonu:** `t` fonksiyonu, metinlerin tek bir merkezden yönetilmesini sağlar. İleride çoklu dil desteği eklenmek istendiğinde sadece bu fonksiyonun içi değiştirilecektir.
* **`utils.ts` (`cn` fonksiyonu):**
  - `clsx` ve `tailwind-merge` kütüphanelerinin birleşimidir. Koşullu CSS sınıflarını (örn: `isActive ? 'bg-red' : 'bg-blue'`) temiz bir şekilde yazmayı sağlar ve Tailwind'in çakışan sınıflarını (örn: `p-4 p-2` durumunda `p-2`'yi ezer) akıllıca çözer.

---

## 🕵️‍♂️ 3. Saklı Kalmış Özellikler ve İnce Detaylar (Hidden Gems)

1. **Güvenlik (Referrer Policy):**
   - Tüm `<img>` etiketlerinde `referrerPolicy="no-referrer"` kullanılmıştır. Bu, dış kaynaklı görseller (picsum, unsplash) yüklenirken tarayıcının kaynak siteye gereksiz referans verisi göndermesini engeller ve 403 Forbidden hatalarının önüne geçer.
2. **Performans (No-Scrollbar):**
   - Yatay kaydırılabilir alanlarda (örn: Explore'daki hashtag listesi) `no-scrollbar` sınıfı kullanılarak, çirkin tarayıcı kaydırma çubukları gizlenmiş, ancak kaydırma işlevi korunmuştur.
3. **Tasarım Dili (Cut-Corner & Glassmorphism):**
   - Uygulamanın imza tasarımı olan kesik köşeler (`cut-corner`), CSS `clip-path` veya özel border teknikleriyle oluşturulmuştur.
   - `glass` varyantları, `backdrop-blur` kullanılarak arka planın bulanıklaştırılmasını ve modern bir cam efekti verilmesini sağlar.
4. **Klavye Erişilebilirliği (a11y):**
   - Arama çubuğunda `onKeyPress` dinleyicisi ile 'Enter' tuşuna basıldığında arama tetiklenir. Kullanıcının illa butona tıklamasına gerek kalmaz.

---

## 🚀 4. Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Üretime (Production) hazırlayın
npm run build
```

---

## 🎨 5. Merkezi Tasarım Sistemi (Centralized Design System)

Uygulama, sürdürülebilirliği ve ölçeklenebilirliği artırmak amacıyla **Merkezi Tasarım Sistemi** mimarisiyle kurgulanmıştır. Bu yapı sayesinde, uygulamanın herhangi bir yerindeki buton, kart veya temel UI elementinin tasarımı (renk, köşe yuvarlama, gölge vb.) tek bir noktadan (`index.css`) değiştirilebilir. Yeni eklenen her sayfa veya bileşen, bu merkezi kuralları otomatik olarak miras alır.

### Nasıl Çalışır?

1. **Tasarım Token'ları (`index.css`):** Tüm renkler, köşe kesim boyutları (`--cut-size`), border-radius değerleri CSS değişkenleri (CSS Variables) olarak tanımlanır.
2. **Merkezi Sınıflar (`@layer components`):** `.btn-base`, `.btn-primary`, `.card-base` gibi sınıflar bu değişkenleri tüketir.
3. **UI Bileşenleri (`UI.tsx`):** `Button`, `Card` gibi React bileşenleri, hardcoded (sabit) Tailwind sınıfları yerine bu merkezi sınıfları kullanır.

Bu sayede, örneğin uygulamanın ana rengini veya butonların köşe kesim stilini değiştirmek istediğinizde, sadece `index.css` dosyasındaki değişkenleri güncellemeniz yeterlidir. Tüm uygulama anında yeni tasarıma uyum sağlar.

### Mimari Diyagram

```mermaid
graph TD
    subgraph "Tasarım Merkezi (index.css)"
        A[CSS Değişkenleri<br>--cut-size, --btn-primary-bg] --> B[Merkezi Sınıflar<br>.btn-base, .card-base]
    end

    subgraph "UI Kütüphanesi (UI.tsx)"
        B --> C[Button Component]
        B --> D[Card Component]
        B --> E[Input Component]
    end

    subgraph "Uygulama Ekranları"
        C --> F[Feed.tsx]
        D --> F
        C --> G[Explore.tsx]
        D --> G
        C --> H[Yeni Eklenen Sayfalar]
        D --> H
    end

    style A fill:#c4f000,stroke:#000,stroke-width:2px,color:#000
    style B fill:#E1D9C5,stroke:#000,stroke-width:2px,color:#000
    style C fill:#F7F5F0,stroke:#000,stroke-width:1px,color:#000
    style D fill:#F7F5F0,stroke:#000,stroke-width:1px,color:#000
    style E fill:#F7F5F0,stroke:#000,stroke-width:1px,color:#000
```

*Bu doküman, uygulamanın mevcut mimarisini ve kod kalitesini belgelemek amacıyla hazırlanmıştır. Gelecekteki geliştirmeler için bir referans noktasıdır.*
