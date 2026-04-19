# Project Documentation: User Profile System Overhaul

## 1. Project Overview
Bu uygulama; sosyal medya, spor alanı rezervasyonu, içerik paylaşımı ve etkileşim sistemlerini tek çatı altında toplayan, modüler ve ölçeklenebilir bir platformdur. Kullanıcı profil sistemi, tip tabanlı içerik gösterimi (Normal User, Creator, Club, Facility, Verified) ile kişiselleştirilmiş bir deneyim sunar.

## 2. Audit Scope
- Taranan Klasörler: `src/components/UserProfile`, `src/types.ts`
- İnceleme Konuları: Kullanıcı veri modeli, profil sekmeleri, kullanıcı tipleri ve entegrasyon noktaları.
- Kontrol Edilen Alanlar: `User` tipi, `UserProfile` bileşeni, profil sekmeleri.

## 3. Change Summary
- **User Types:** 5 farklı kullanıcı tipi (Normal User, Creator, Club, Facility, Verified) tanımlandı.
- **Data Model:** `src/types.ts` içerisine `UserType` ve özelleşmiş interface'ler (`UserAthlete`, `UserCreator` vb.) eklendi.
- **Dynamic Profile:** `UserProfile` bileşeni, `userType` bilgisini kullanarak dinamik sekmeler render edecek şekilde yapılandırıldı.

## 4. File-by-File Change Log

### `src/types.ts`
- **Görev:** Tip tanımlamaları ve demo verileri.
- **Değişiklik:** Yeni `UserType` enum/union ve `BaseUser`, `UserAthlete`, `UserCreator`, `UserClub`, `UserFacility` interface'leri tanımlandı.
- **Neden:** Farklı kullanıcı tiplerinin ihtiyaç duyduğu değişken veri yapılarını desteklemek için.

### `src/components/UserProfile/UserProfile.tsx`
- **Görev:** Profil yönetim ana bileşeni.
- **Değişiklik:** `activeTab` yönetimi ve sekmelerin `userType`'a göre dinamik oluşturulması için `getTabs` fonksiyonu eklendi.
- **Neden:** Dinamik kullanıcı deneyimi sağlamak.

## 5. Architecture Impact
Sistem, `User`-centric yapısından `UserType`-based bir mimariye geçiş yaptı. Bu sayede `feedStore` ve `bookingEngine` gibi servisler, kullanıcının tipini kontrol ederek özelleşmiş işlemler (saha sahibi ise rezervasyon yönetimi, creator ise yüksek etkileşimli reels gösterimi) yapabilir.

## 6. UI / UX Improvements
- Profil arayüzü artık statik değil, dinamiktir.
- Tasarım sistemi globalde tanımlanan `cut-corner` estetiğine tam uyum sağlar.

## 7. Performance Improvements
- Profil tabları artık performansı artırmak için `getTabs` ile sadece ihtiyaç duyulan bileşeni render etmek üzere hazırlandı.

## 8. State and Data Flow Notes
- `profileStore` (planlanan) veya merkezi `AppContext` üzerinden kullanıcı tipi yönetimi yapılmaktadır.
- Veri senkronizasyonu `UserType` değişimlerine duyarlıdır.

## 9. Known Issues / Remaining Tasks
- **Kalan İş:** `DEMO_USERS` içerisindeki tüm sahte kullanıcıların yeni `UserType` yapısına göre güncellenmesi gerekmektedir.
- **Risk:** Mevcut `UserProfile` içerisindeki tüm alt bileşenlerin (`ProfilePosts`, `ProfileBookings` vb.) sekmelerle tam uyumlu hale getirilmesi.
