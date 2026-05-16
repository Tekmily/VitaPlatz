# VitaPlatz - Kapsamlı Spor ve Sosyal Ağ Platformu

© Yusuf Tekmil - Tüm Hakları Saklıdır.

---

## Proje Hakkında
**VitaPlatz**, sporcuları, antrenörleri, spor kulüplerini ve sporseverleri tek bir çatı altında toplayan; yapay zeka (AI) destekli oyuncu analizi, algoritmik takım arkadaşı bulma (Matchmaker) sistemi ve gelişmiş rezervasyon modüllerini içinde barındıran tam donanımlı bir **Sosyal Ağ ve Spor Yönetimi** platformudur. Kapsamlı sosyal akış özellikleri (Reels, Story, Canlı Yayın) ile sporun enerjisini dijital dünyaya taşır.

---

## 🛠 Temel Özellikler Modülleri

### 1. Sosyal Akış ve Etkileşim (Feed & Social Engagement)
- **Kapsamlı Gönderi Türleri:** Metin, Fotoğraf, Video, Reels, Hikaye (Story) ve Anket (Poll) oluşturma desteği. 
- **Oluşturulan İçeriklerin Dağıtımı:** Yeni bir içerik (Örn. NewPostOverlay üzerinden) oluşturulduğunda **eşzamanlı olarak** sosyal akışa (FeedStore), kullanıcının takipçilerine ve "Keşfet" (Explore) bölümlerine yansır. Hikayeler birleştirilerek en üst menüde toplanır.
- **Kullanıcı Etkileşimi:** Beğenme (Like), Yorum yapma (Comment), İleri düzey gönderi paylaşımı (Story Share), Repost ve İçerik kaydetme.
- **Canlı Yayın & Hikayeler:** Gerçek zamanlı canlı yayın arayüzü (LiveStreamOverlay) ve geçici / süreli içerik gösterimi (StoryViewer).

### 2. Yapay Zeka Destekli Oyuncu Gelişimi (AI Scout & Coach)
- **AI Coach (Virtual Coach):** Kullanıcılara antrenman tavsiyeleri, istatistiklerine dayalı iyileştirme adımları sunan yapay zeka spor koçu.
- **AI Scout & Analiz:** Oyuncunun temel performans verilerini (Score, Rating, Geçmiş Maçlar) inceleyip "Scout Card" sistemiyle profesyonel bir oyuncu profillemesi ve pazar analizi çıkaran altyapı.

### 3. Matchmaker: Algoritmik Takım Arkadaşı ve Rakip Eşleştirme
- **Puanlama Algoritması:** `matchmaking.ts` dosyasında yer alan `calculateMatchScore` mekaniği sayesinde, kullanıcıların:
  1. Tercih Ettiği Spor Branşları (Örn. Tenis, Futbol),
  2. Oyun İçi Mevkileri / Rolleri (Futbolda Forvet arayana Kaleci veya Defans önerme gibi tamamlayıcı eşleştirmeler),
  3. Beceri Seviyesi (Level Matching) birbirleriyle çapraz analiz edilerek 1 ile 100 arasında bir **Match Score** hesaplanır. En yüksek puana sahip potansiyel eşleşmeler sistem tarafından önerilir.

### 4. Saha Rezervasyonları ve Kulüp Yönetimi (Courts, Facilities & Clubs)
- **Harita ve Kort Keşfi (Courts Map):** Yakındaki spor tesislerini ve boş sahaları harita (Map) üzerinde konumlarına (Geolocation) göre filtreleme ve listeleme.
- **Saha Kiralama (Booking):** Anlık olarak tarih ve saat bazlı boş alanların rezerve edilmesi sistemi.
- **Kulüp Paneli (Club Admin Panel):** Kulüp sahiplerinin maçlık saha organizasyonlarını, tesislerini, üye profillerini (Membership Tiers) ve kulüp kimyasını (Club Chemistry) yönettikleri gelişmiş modül. 

### 5. Rekabet: Maçlar ve Turnuvalar (Competitions)
- **Maç İlanı ve Takım Davetleri:** Herkese açık (Public) veya gizli (Private) maç organizasyonu kurma. Maç ilanlarına davet gönderme veya davetlere katılma (Match Join Requests).
- **Turnuva Ağacı (Tournament Bracket):** Kulüplerin/organizatörlerin turnuva yönetimi için maç ağaçlarını oluşturup, takoz puanlama sistemini takip edebildiği ekranlar.
- **Maçın Yıldızı (Match Hero):** Oynanan maçların ardından oyuncular puanlanır ve oylama (MatchHeroVoting) yoluyla sahanın en değerli kullanıcısı belirlenir. 

### 6. Cüzdan, Ödeme ve Abonelik (Wallet, Payment & Subscriptions)
- Kulüp üyeliği, Saha/Eğitmen (Trainer) rezervasyonları gibi ücretli işlemler için dahili **Wallet (Cüzdan)** entegrasyonu. (Örn: Yetkisiz işlemler için InsufficientBalanceModal tetiklenmesi). Hesaba ait ödemeler, pro abonelik yükseltmeleri desteklenir.

---

## 🏗 Mimari Yapı ve Teknik Detaylar

### Frontend Algoritması ve State Management 
Projenin önyüzü (Frontend) güncel **Vite + React (TypeScript)** kullanılarak donatılmıştır. Optimizasyon odaklıdır:
- **State Mimari (Zustand & Context API):** 
  En tepeden (AppContent) Auth ve Veri (`DataContext`) bağlamları sarmalanır. Daha sonra sosyal etkileşim (`SocialContext`) ve bileşen tabanlı storelar aracılığıyla (Örn. `useFeedStore`, `useMatchStore`) state takibi hızlı bir şekilde lokalize edilir. Bu, büyük verilerin performansı sarsmadan eş zamanlı render edilmesini sağlar.
- **Virtualization & Lazy Loading:** Yüksek DOM maliyeti getiren video / Reels listeleri ve haritalar `React.lazy`, list virtualization (React-Window) kullanılarak modülerleştirilmiş, kullanıcı deneyimi akıcı hale getirilmiştir. Pürüzsüz animasyon geçişleri için `Framer Motion` entegredir.

### Backend ve Veri Yapısı (Java Spring Boot 3.4 & PostgreSQL)
*Güncelleme Durumu: Node.js/SQLite mock yapısı profesyonel kullanıma geçirilmiştir.*
- **Rest API İskeleti:** Tüm platform veri alışverişleri `/api/v1` sözleşmeleriyle standartlaştırılmıştır.
- **Modüler Spring Boot `Service` Katmanları:** 
  `/backend/src/main/java/com/vitaplatz/backend/service/` altında bulunan (örn: AuthService, MatchService, TeammateService vs.) servis katmanları, controller üzerinden gelen talepleri algoritmik süzgeçten geçirip DB (PostgreSQL) üzerinden CRUD yapar.
- **Güvenlik Standardı:** JWT tabanlı doğrulama sistemi; Admin, Kulüp Yöneticisi ve Standart kullanıcı rollerine göre ayrılmış (Role-Based Access Control) uç nokta erişimleri.

---

## 🚀 Özet Akış Şeması Örneği: (İçerik Paylaşımı Algoritması)
1. Kullanıcı `NewPostOverlay.tsx` üzerinden bir fotoğraf, video veya reels seçer.
2. `createPost` fonksiyonu asenkron yapıda `DataRepository`'ye (ve ardından backend'e) gönderiyi iletir.
3. Backend gönderi türünü (`type='story', 'post', 'reel'`) belirleyip kaydederken, ön yüz `useFeedStore.getState().addPost()` ile **gerçek zamanlı (optimistic update)** olarak kullanıcıyı bekletmeden Post'u listeye ekler.
4. `Feed.tsx` veya `Stories.tsx`'te bulunan listeler anında güncellenir. Eğer gönderi tipi Story ise, algoritmamız tüm eski hikâyeler ile yeni atılanları çakıştırıp (Map kullanarak), aynı kullanıcının tek bir hikaye çemberinde görünmesini (StoryViewer entegrasyonu) sağlar.

© 2026 Yusuf Tekmil. Tüm Hakları Saklıdır.

