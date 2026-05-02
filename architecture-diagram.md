# VitaPlatz Architecture Diagram

```mermaid
graph TD
    A[App.tsx - Ana Giriş Noktası] --> B(AppContext Provider)
    B --> C{Kullanıcı Giriş Yapmış mı?}
    
    C -- Hayır --> D[Auth.tsx - Giriş/Kayıt Ekranı]
    
    C -- Evet --> E[Ana Uygulama Arayüzü]
    
    E --> F[Sidebar / Navigation]
    E --> G[Topbar - Canlı Maç Bandı]
    E --> H[Ana İçerik Alanı]
    
    H --> I[Feed - Akış ve Hikayeler]
    H --> J[Explore - Keşfet]
    H --> K[Courts - Saha Kiralama]
    H --> L[Matches - Canlı Maçlar]
    H --> M[UserProfile - Kullanıcı Profili]
    H --> N[Payment - Cüzdan ve Ödeme]
    
    K --> O[CourtDetailsModal - Rezervasyon İşlemi]
    O --> P{Bakiye Yeterli mi?}
    P -- Evet --> Q[Rezervasyon Onaylandı]
    P -- Hayır --> R[InsufficientBalanceModal]
    R -- Evet --> N
    
    M --> S[AdminPanel - Yönetici İşlemleri]
```
