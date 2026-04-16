# State Yönetimi (State Management)

Bu doküman, uygulamanın durum (state) yönetim mimarisini, veri akışını ve `AppContext` yapısını açıklamaktadır.

## 1. Genel Yaklaşım

Uygulama, global state yönetimi için **React Context API** (`src/context/AppContext.tsx`) kullanmaktadır. Redux veya MobX gibi harici kütüphaneler yerine Context API tercih edilmiştir çünkü:
- Uygulama boyutu ve karmaşıklığı için yeterlidir.
- Ekstra bağımlılık gerektirmez.
- React'in kendi ekosistemiyle tam uyumludur.

Lokal state'ler (sadece bir bileşeni ilgilendiren durumlar, örn. bir formun input değerleri) ilgili bileşenlerin içinde `useState` veya `useReducer` ile yönetilir.

## 2. AppContext Yapısı

`AppContext.tsx`, uygulamanın kalbidir. Tüm global veriler ve bu verileri değiştiren fonksiyonlar burada tanımlanır.

### 2.1. Temel State Kategorileri

`AppContext` içindeki state'ler şu kategorilere ayrılabilir:

#### A. Kullanıcı ve Oturum (Auth)
- `isAuthenticated` (boolean): Kullanıcının giriş yapıp yapmadığını tutar.
- `currentUser` (User): Aktif kullanıcının tüm bilgilerini (profil, bakiye, takip ettikleri vb.) tutar.

#### B. UI ve Navigasyon
- `activeTab` (number): Alt/Yan menüde hangi sekmenin aktif olduğunu tutar (0: Feed, 1: Explore, vb.).
- `activeOverlay` (string): Tam ekran açılan katmanları yönetir ('profile', 'messaging', 'none' vb.).
- `activeSheet` (string): Alt çekmeceleri yönetir ('comments', 'share', 'none' vb.).
- `isSidebarCollapsed` (boolean): Masaüstü görünümde sidebar'ın açık/kapalı durumunu tutar.
- `toastMessage` (string | null): Ekranda gösterilecek geçici bildirim mesajını tutar.

#### C. Ayarlar ve Kişiselleştirme
- `settings` (SettingsState): Bildirim tercihleri, gizlilik ayarları vb.
- `language` (LanguageCode): Aktif dil seçimi ('tr', 'en', 'de' vb.).
- `accentColor` (string): Uygulamanın ana tema rengi (Hex kodu).

#### D. Veri Koleksiyonları (Mock/Cache)
- `posts` (Post[]): Ana akıştaki gönderiler.
- `explorePosts` (ExplorePost[]): Keşfet sayfasındaki gönderiler.
- `courts` (Court[]): Kort listesi.
- `matches` (Match[]): Maç listesi.
- `bookings` (Booking[]): Kullanıcının rezervasyonları.
- `messages` (Message[]): Mesaj geçmişi.
- `chatList` (Chat[]): Kullanıcının sohbet listesi.
- `notifications` (any[]): Bildirim listesi.

### 2.2. State Değiştirici Fonksiyonlar (Actions)

State'leri doğrudan değiştirmek yerine, `AppContext` içinde tanımlanan fonksiyonlar kullanılır. Bu fonksiyonlar iş mantığını (business logic) da içerir.

Önemli fonksiyonlar:
- `updateCurrentUser(data)`: Aktif kullanıcının bilgilerini günceller.
- `bookCourt(booking)`: Yeni bir rezervasyon oluşturur ve bakiyeyi düşer.
- `sendMessage(text, receiverId)`: Yeni bir mesaj gönderir.
- `likePost(postId)`: Bir gönderiyi beğenir/beğenmekten vazgeçer.
- `followUser(userId)`: Bir kullanıcıyı takip eder.
- `deductVtCoin(amount, description)`: Kullanıcının bakiyesinden düşüm yapar.

## 3. Veri Akışı (Data Flow)

1. **Okuma:** Herhangi bir bileşen, global bir veriye ihtiyaç duyduğunda `useAppContext()` hook'unu çağırır.
   ```tsx
   const { currentUser, posts } = useAppContext();
   ```
2. **Yazma:** Bileşen, bir kullanıcı aksiyonu sonucu veriyi değiştirmek istediğinde yine `useAppContext()` içindeki ilgili fonksiyonu çağırır.
   ```tsx
   const { likePost } = useAppContext();
   <button onClick={() => likePost(post.id)}>Beğen</button>
   ```
3. **Güncelleme:** Fonksiyon çalışır, `AppContext` içindeki state güncellenir. React, bu state'i kullanan tüm bileşenleri otomatik olarak yeniden render eder (Re-render).

## 4. Performans Optimizasyonları

Context API kullanırken gereksiz render'ları önlemek için:
- Çok sık değişen ve sadece belirli bileşenleri ilgilendiren state'ler (örn. bir video oynatıcının saniyesi) Context'e konulmamalı, lokal state'te tutulmalıdır.
- İleride uygulama büyüdüğünde, `AppContext` birden fazla Context'e (örn. `AuthContext`, `UIContext`, `DataContext`) bölünebilir.
