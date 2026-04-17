# 📄 API_REFERENCE.md

## API ve Servis Referansları

Uygulama, hem kendi mock servislerini hem de gerçek dış API'leri kullanmaktadır.

### 🌐 Dış Servis Entegrasyonları

Uygulama, `src/services/videoService.ts` üzerinden aşağıdaki servisleri kullanır:

#### 1. Pixabay API
- **Amaç**: Genel videolar ve görseller sağlamak.
- **Endpoint**: `https://pixabay.com/api/`
- **Kullanım**: `getVideo`, `getShortVideo`.

#### 2. Pexels API
- **Amaç**: Yüksek kaliteli dikey videolar ve fotoğraflar.
- **Endpoint**: `https://api.pexels.com/v1/`
- **Kullanım**: `getImage`, `getShortVideo`.

#### 3. TheSportsDB API
- **Amaç**: Gerçek spor takımlarının logolarını çekmek.
- **Endpoint**: `https://www.thesportsdb.com/api/v1/json/3/searchteams.php`
- **Kullanım**: `getTeamLogo`.

### 🛡️ İç Servisler

#### 1. Encryption Service (`src/services/encryptionService.ts`)
- **Amaç**: Hassas verileri (Kart bilgileri vb.) RSA ile şifrelemek.
- **Endpoint**: `/api/public-key` (Backend'den public key ister).
- **Fonksiyon**: `encryptData(data)`.

#### 2. Health Sync Service
- **Amaç**: Kullanıcının adım ve kalori verilerini senkronize etmek.
- **Fonksiyon**: `AppContext.syncHealthData`.

### 📊 Veri Yapıları (Mock API)

Uygulama başlangıçta `types.ts` içindeki demo verileri kullanır:
- `DEMO_USERS`: Kullanıcı profilleri.
- `DEMO_POSTS`: Akış gönderileri.
- `DEMO_COURTS`: Saha verileri.
- `DEMO_MATCHS`: Canlı skorlar.
