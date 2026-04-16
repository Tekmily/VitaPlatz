# Fonksiyonel Akış (Functional Flow)

Bu doküman, uygulamanın nasıl çalıştığını ve kullanıcı aksiyonlarına göre veri/ekran akışını açıklamaktadır.

## 1. Uygulama Başlatma Akışı

1. **Giriş Noktası:** Kullanıcı uygulamayı açtığında `src/main.tsx` çalışır.
2. **Context Provider:** `AppProvider` (`AppContext.tsx`) uygulamayı sarar ve global state'i başlatır. Mock veriler (kullanıcılar, kortlar, maçlar) state'e yüklenir.
3. **App Bileşeni:** `src/App.tsx` render edilir.
4. **Oturum Kontrolü:** `AppContext` içindeki `isAuthenticated` state'i kontrol edilir.
   - Eğer `false` ise, `Auth` bileşeni (Giriş/Kayıt ekranı) gösterilir.
   - Eğer `true` ise, ana uygulama arayüzü yüklenir.

## 2. Ana Ekran ve Navigasyon Akışı

Uygulama, mobil ve masaüstü görünümlerine göre farklı navigasyon yapıları sunar:
- **Masaüstü:** Sol tarafta `Sidebar`, üstte `Topbar`.
- **Mobil:** Altta `BottomNav`, üstte `Topbar`.

Kullanıcı menülerden birine tıkladığında:
1. `AppContext` içindeki `setActiveTab` fonksiyonu tetiklenir.
2. `App.tsx` içindeki `renderContent` fonksiyonu, `activeTab` değerine göre ilgili bileşeni (Feed, Explore, Matches, vb.) render eder.
3. Bileşenler `React.lazy` ile yüklendiği için, ilk tıklamada `Suspense` fallback (Yükleniyor...) gösterilir.

## 3. Overlay (Katman) Akışı

Ana ekranın üzerine açılan tam ekran veya yarım ekran pencereler (Profil, Mesajlar, Ayarlar vb.) `activeOverlay` state'i ile yönetilir.

1. Kullanıcı bir profile veya mesaja tıkladığında `setActiveOverlay('profile')` veya `setActiveOverlay('messaging')` çağrılır.
2. `App.tsx` içindeki `AnimatePresence` bloğu, ilgili overlay bileşenini animasyonlu bir şekilde ekrana getirir.
3. Kapatma butonuna basıldığında `setActiveOverlay('none')` çağrılır ve katman kapanır.

## 4. Modal ve Sheet Akışı

Daha küçük pop-up'lar ve alt çekmeceler (Bottom Sheets) için `activeSheet` ve özel modal state'leri kullanılır.

- **Yorumlar:** `setActiveSheet('comments')` -> `CommentsSheet` bileşeni açılır.
- **Paylaşım:** `setActiveSheet('share')` -> `ShareSheet` bileşeni açılır.
- **Kort Detayı:** `setActiveCourtId(id)` -> `CourtDetailsModal` bileşeni açılır.

## 5. Kullanıcı Etkileşim Akışları

### 5.1. Gönderi Beğenme (Like)
1. Kullanıcı kalp ikonuna tıklar.
2. Bileşen, `AppContext`'ten `likePost(postId)` fonksiyonunu çağırır.
3. `AppContext`, ilgili gönderiyi bulur, beğeni sayısını artırır/azaltır ve `posts` state'ini günceller.
4. React, değişikliği algılar ve UI'ı günceller.

### 5.2. Kort Rezervasyonu
1. Kullanıcı `Courts` sekmesinden bir kort seçer.
2. `CourtDetailsModal` açılır.
3. Kullanıcı "Rezervasyon Yap" butonuna tıklar.
4. `bookCourt(bookingData)` fonksiyonu çağrılır.
5. Kullanıcının bakiyesi (VtCoin) kontrol edilir.
   - Yetersizse: `showInsufficientBalancePrompt` tetiklenir ve uyarı modalı açılır.
   - Yeterliyse: Bakiye düşülür, rezervasyon `bookings` state'ine eklenir ve başarı mesajı (`showToast`) gösterilir.

### 5.3. Mesajlaşma
1. Kullanıcı `Inbox` veya bir profil üzerinden "Mesaj Gönder"e tıklar.
2. `MessageWindow` açılır.
3. Kullanıcı mesaj yazar ve gönderir.
4. `sendMessage(text, receiverId)` fonksiyonu çağrılır.
5. Mesaj `messages` state'ine eklenir ve UI anında güncellenir.

## 6. Veri Akışı (Data Flow)

Uygulama şu an için büyük ölçüde istemci tarafında (client-side) çalışmaktadır.
- **Okuma:** Bileşenler verileri `useAppContext()` hook'u üzerinden okur.
- **Yazma:** Bileşenler verileri değiştirmek için yine `useAppContext()` içindeki fonksiyonları (örn. `updateCurrentUser`, `setPosts`) kullanır.
- **Kalıcılık:** Gerçek bir veritabanı bağlantısı kurulana kadar veriler React state'inde (memory) tutulur. Sayfa yenilendiğinde veriler sıfırlanır (mock verilere döner).
