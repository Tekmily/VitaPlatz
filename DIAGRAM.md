# VitaPlatz Mimari ve Çalışma Diyagramı

Bu dosya, VitaPlatz uygulamasının bileşenler arası ilişkilerini ve veri akışını gösteren Mermaid.js tabanlı bir diyagram içerir.

```mermaid
graph TD
    %% Ana Giriş ve Context
    Index[index.tsx / main.tsx] --> AppRoot[App.tsx]
    AppRoot --> AppProvider[AppContext.tsx<br/>Global State Yönetimi]
    
    %% AppContext'ten beslenen ana yapı
    AppProvider --> Auth{Giriş Yapıldı mı?}
    
    Auth -- Hayır --> AuthScreen[Auth.tsx<br/>Giriş / Kayıt Ekranı]
    Auth -- Evet --> MainLayout[Ana Düzen]
    
    %% Ana Düzen Bileşenleri
    MainLayout --> Sidebar[Sidebar<br/>Masaüstü Menü]
    MainLayout --> Topbar[Topbar<br/>Üst Menü]
    MainLayout --> BottomNav[BottomNav<br/>Mobil Menü]
    MainLayout --> ContentArea[İçerik Alanı<br/>motion.div ile kaydırılabilir]
    
    %% İçerik Alanındaki Sekmeler (Tabs)
    ContentArea --> Feed[Feed.tsx<br/>Ana Akış]
    ContentArea --> Explore[Explore.tsx<br/>Keşfet]
    ContentArea --> Reels[Reels.tsx<br/>Kısa Videolar]
    ContentArea --> Live[Live.tsx<br/>Canlı Yayınlar]
    ContentArea --> Matches[Matches.tsx<br/>Maç Merkezi]
    ContentArea --> Courts[Courts.tsx<br/>Sahalar]
    ContentArea --> Teams[Teams.tsx<br/>Takımlar]
    ContentArea --> AdminTabs[Admin Sekmeleri<br/>İade, Transfer, Gider vb.]
    
    %% Modallar ve Overlay'ler (Global)
    AppProvider -.-> Overlays[Overlay & Modallar]
    Overlays --> UserProfile[UserProfile.tsx<br/>Kullanıcı Profili]
    Overlays --> MatchDetails[MatchDetails.tsx<br/>Maç Detayı]
    Overlays --> CourtDetails[CourtDetailsModal.tsx<br/>Saha Detayı]
    Overlays --> Settings[Settings.tsx<br/>Ayarlar]
    Overlays --> MessageWindow[MessageWindow.tsx<br/>Mesajlaşma]
    
    %% Etkileşim Örnekleri
    Feed -.-> |Kullanıcıya Tıkla| UserProfile
    Matches -.-> |Maça Tıkla| MatchDetails
    Courts -.-> |Sahaya Tıkla| CourtDetails
    Sidebar -.-> |Sekme Seç| ContentArea
    
    %% Tema Sistemi
    AppProvider -.-> ThemeSystem[Tema Sistemi<br/>index.css CSS Değişkenleri]
    ThemeSystem -.-> |Renkleri Uygula| MainLayout
    ThemeSystem -.-> |Renkleri Uygula| Overlays
```

## Diyagram Açıklaması

1. **Başlangıç**: Uygulama `App.tsx` üzerinden başlar ve tüm bileşenleri `AppProvider` (Context API) ile sarar.
2. **Yetkilendirme**: Kullanıcı giriş yapmamışsa `Auth.tsx` gösterilir. Giriş yapılmışsa ana düzen yüklenir.
3. **Gezinme (Navigation)**: `Sidebar`, `Topbar` ve `BottomNav` kullanıcının sekmeler arası geçiş yapmasını sağlar. Admin kullanıcılar için menü öğeleri filtrelenir.
4. **İçerik Alanı**: Seçilen sekmeye göre (Feed, Explore, Reels vb.) içerik yatay bir düzlemde kaydırılarak gösterilir. Admin panelleri de bu düzleme entegre edilmiştir.
5. **Modallar**: Kullanıcı bir detaya (profil, maç, saha) tıkladığında, ilgili modal ekranın üzerinde (overlay) açılır. Bu modallar global state üzerinden yönetilir.
6. **Tema**: `AppContext` üzerinden yönetilen tema durumu, `index.css`'teki CSS değişkenlerini tetikleyerek tüm uygulamanın renklerini (Açık/Koyu) anında değiştirir.
