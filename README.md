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

* **Çoklu Adım (Multi-step) Kayıt Akışı:**
  - Kullanıcı kayıt olurken tek bir devasa form görmek yerine, bilişsel yükü (cognitive load) azaltmak için 3 aşamalı bir akışa sokulur.
  - `AnimatePresence mode="wait"` kullanılarak, bir adım (örneğin register-1) DOM'dan silinirken çıkış animasyonu tamamlanana kadar beklenir, ardından yeni adım render edilir.
* **Rol Bazlı Test Hesapları ve Otomatik Yönlendirme:**
  - `handleLogin` fonksiyonu içerisinde statik bir kimlik doğrulama simülasyonu vardır. `admin`, `owner`, `user` ve `yusuftekmil` hesapları, sisteme farklı yetki seviyeleriyle giriş yapılmasını sağlar.
  - Giriş yapıldıktan sonra sistem kullanıcının rolünü (Super Admin, Business Admin, Media, User) tespit eder ve onu otomatik olarak ilgili panele yönlendirir.

### 👑 B. Rol Bazlı Erişim Kontrolü (RBAC) ve Yönetim Panelleri
Sistem, gerçek dünya senaryolarına uygun olarak katmanlı bir rol mimarisine sahiptir:

* **Super Admin Panel (`SuperAdminPanel.tsx`):** Sistemin en üst düzey yöneticileri içindir. Karanlık tema (dark mode) ile tasarlanmış olup, sistem ayarları, global finans ve kullanıcı yönetimi gibi kritik modülleri barındırır.
* **Business Admin Panel (`BusinessAdminPanel.tsx`):** Kulüp yöneticileri, tesis sahipleri ve etkinlik organizatörleri (Business Roles) içindir. Kullanıcının spesifik rolüne göre menüler dinamik olarak oluşturulur.
* **Media Panel (`MediaPanel.tsx`):** İçerik üreticileri, gazeteciler ve yayıncılar içindir.
* **User Panel:** Standart kullanıcılar, sporcular ve antrenörler içindir.

### 🌍 C. Keşfet Ekranı: `Explore.tsx`
Bu bileşen, yüksek performanslı veri listeleme ve DOM dışı (out-of-DOM) render tekniklerini barındırır.

* **React Portal ile Modal Yönetimi (Kritik Detay):**
  - Bir görsele tıklandığında açılan detay modali, `Explore` bileşeninin DOM hiyerarşisi içinde render edilmez. Doğrudan `<body>` etiketinin sonuna eklenir. Bu, CSS z-index ve overflow sorunlarını kökten çözer.

### ⚽ D. Maç Merkezi: `Matches.tsx` ve `MatchDetails.tsx`
Gerçek zamanlı veri akışını simüle eden, filtreleme ve detaylandırma bileşenidir.

* **Canlı Maç İndikatörü (Live Pulse):**
  - Maç durumu 'live' ise, kırmızı bir nokta ve yanıp sönme efekti (`live-pulse` CSS class'ı) devreye girer. Bu, kullanıcının dikkatini anında canlı maçlara çeker.

### 📱 E. Akış (Feed) ve Profil (Profile) Ekranları
* **Feed.tsx:** Sosyal medya akışını temsil eder. Gönderiler (posts), kullanıcı etkileşimleri (beğeni, yorum) ve hikayeler (stories) burada listelenir.
* **Profile.tsx:** Kullanıcının kişisel istatistiklerini, rozetlerini (badges) ve geçmiş gönderilerini barındırır. Rol bazlı (admin, pro athlete vb.) özel etiketler burada dinamik olarak render edilir.

### 🛠 F. Global State ve Araçlar (Context & Utils)
* **`AppContext.tsx` (Global State):**
  - Uygulamanın kalbidir. `currentUser`, `isAuthenticated`, `activeMatchId` gibi tüm bileşenlerin ihtiyaç duyduğu veriler burada tutulur.
  - **Toast Sistemi:** `showToast` fonksiyonu, ekranda 3 saniye görünüp kaybolan bildirimler üretir.
* **`utils.ts` (`cn` fonksiyonu):**
  - `clsx` ve `tailwind-merge` kütüphanelerinin birleşimidir. Koşullu CSS sınıflarını temiz bir şekilde yazmayı sağlar.

---

## 🎨 3. Merkezi Tasarım Sistemi ve "Kesik Köşe" (Cut-Corner) Mimarisi

Uygulama, sürdürülebilirliği ve ölçeklenebilirliği artırmak amacıyla **Merkezi Tasarım Sistemi** mimarisiyle kurgulanmıştır. Son güncellemelerle birlikte Apple tarzı minimal UI prensipleri benimsenmiş ve uygulamanın imzası olan "Kesik Köşe" (cut-corner) tasarımı globalleştirilmiştir.

### A. Global "Cut-Corner-SM" Entegrasyonu
Kullanıcı talebi doğrultusunda, uygulamanın A'dan Z'ye her köşesine `cut-corner-sm` tasarımı uygulanmıştır.
1. **CSS Override (Ezme) Stratejisi:** Tailwind'in tüm yuvarlatma sınıfları (`.rounded-xl`, `.rounded-full`, `.rounded-2xl`, vb.) `src/index.css` içerisinde `@layer utilities` kullanılarak ezilmiştir.
2. **Dinamik Clip-Path:** `clip-path: polygon(...)` formülü kullanılarak, nesnelerin köşeleri 8px boyutunda kesilmiştir.
3. **Ölçeklenebilirlik (Min Fonksiyonu):** Çok küçük nesnelerin (örneğin bildirim noktaları) kaybolmasını önlemek için `min(var(--cut-size-sm), 30%)` formülü kullanılmıştır. Bu sayede nesne ne kadar küçük olursa olsun, kesik köşe oranı %30'u geçmez ve nesnenin formu korunur.
4. **Yönlü Kesimler:** Sadece üst köşeleri yuvarlatan `.rounded-t-*` sınıfları için özel bir `clip-path` yazılarak sadece üst sağ ve üst sol köşelerin kesilmesi sağlanmıştır.

### B. Apple-Style Minimal UI ve Glassmorphism
- **Renk Paleti:** Daha aydınlık, ferah ve profesyonel bir görünüm için açık renk teması ve Apple Mavisi (`#007AFF`) vurgu rengi olarak belirlenmiştir.
- **Tipografi:** `Inter` ve `SF Pro Display` fontları kullanılarak okunabilirlik en üst düzeye çıkarılmıştır.
- **Glassmorphism:** Yarı saydam arka planlar (`backdrop-blur`) ve ince beyaz kenarlıklar (`border-white/10`) kullanılarak modern ve derinlikli bir arayüz oluşturulmuştur.

---

## 🐛 4. Son Hata Düzeltmeleri (Bug Fixes)

Sistem mimarisi güncellenirken tespit edilen kritik bir hata başarıyla giderilmiştir:

* **Hata:** `Feed.tsx` bileşeninde, kullanıcının kendi avatarını gösteren kısımda (`currentUser.avatar`) uygulamanın çökmesine (crash) neden olan bir referans hatası mevcuttu.
* **Kök Neden:** `currentUser` objesi, `useAppContext` hook'undan destruct (parçalanarak alınma) edilmemişti, bu nedenle `undefined` olarak değerlendiriliyordu.
* **Çözüm:** `Feed.tsx` dosyasının 13. satırında `currentUser` değişkeni `useAppContext` destructuring işlemine dahil edilerek hata giderildi ve uygulamanın stabil çalışması sağlandı.

---

## 🚀 5. Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Üretime (Production) hazırlayın
npm run build
```

*Bu doküman, uygulamanın mevcut mimarisini, kod kalitesini ve son yapılan güncellemeleri belgelemek amacıyla hazırlanmıştır. Gelecekteki geliştirmeler için bir referans noktasıdır.*
