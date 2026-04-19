# 📱 Uygulama Teknik Dokümantasyonu (README.md)

## 1. 📌 Genel Bakış

Bu uygulama; sosyal medya, spor alanı rezervasyonu, içerik paylaşımı ve etkileşim sistemlerini tek çatı altında toplayan, modüler ve ölçeklenebilir bir platformdur.

### Ana özellikler:

* Gönderi paylaşımı (video, fotoğraf, metin)
* Reels (kısa video akışı)
* Uzun video desteği
* Sosyal etkileşim (beğeni, yorum, değerlendirme)
* Harita tabanlı saha keşfi
* Takipçi sistemi
* Tema ve UI kişiselleştirme

---

## 2. 🏗️ Genel Mimari

Uygulama aşağıdaki katmanlardan oluşur:

### Frontend

* React / Vite
* TailwindCSS (custom design system ile)
* State management (Context / store)

### Backend (varsayılan yapı)

* REST API / GraphQL
* Medya işleme servisi
* Feed dağıtım sistemi

### Media Pipeline

* Upload
* Processing
* Thumbnail/Poster generation
* Streaming hazırlığı

---

## 3. 📂 Dosya Yapısı

```text
/src
 ├── components
 │   ├── feed
 │   ├── reels
 │   ├── post
 │   ├── media
 │   ├── map
 │   └── ui
 │
 ├── pages
 │   ├── Home
 │   ├── Profile
 │   ├── Reels
 │   ├── Map
 │   └── Studio
 │
 ├── services
 │   ├── api
 │   ├── media
 │   ├── auth
 │   └── feed
 │
 ├── store
 │   ├── feedStore
 │   ├── userStore
 │   ├── mediaStore
 │   └── uiStore
 │
 ├── hooks
 │   ├── useFeed
 │   ├── useMedia
 │   ├── useViewport
 │   └── useTheme
 │
 ├── styles
 │   └── index.css
 │
 └── utils
     ├── formatters
     ├── validators
     └── helpers
```

---

## 4. 🎨 Tasarım Sistemi

### 4.1 Temel Kurallar

* Tüm UI merkezi CSS üzerinden yönetilir
* `cut-corner` tasarım zorunludur
* `rounded-*` tamamen devre dışıdır
* Glass + blur sistemi globaldir

### 4.2 Theme Engine

* Kullanıcı seçtiği renk → tüm UI’ya yayılır
* Renkler doğrudan değil türetilerek kullanılır

### 4.3 Design Tokens

```css
--color-primary
--bg-primary
--text-primary
--glass-bg
--border-card
```

---

## 5. 🧩 Bileşen Mimarisi

### Ana bileşenler:

#### Feed

* FeedPostCard
* ReelsInsertBlock
* FeedEngine

#### Post

* PostCard
* PostMediaRenderer
* PostTextRenderer

#### Media

* VideoPreviewCard
* InteractiveVideoPlayer
* ImageGallery

#### Reels

* ReelsCard
* ReelsViewer
* ReelsBridge

#### Map

* MapContainer
* MarkerCluster
* MapLoader

#### Studio

* PostStudio
* MediaUploader
* Editor

---

## 6. 🎬 Medya Sistemi

### 6.1 Video Akışı

Video iki aşamada çalışır:

#### Aşama 1 (Preview)

* Thumbnail gösterilir
* Video yüklenmez

#### Aşama 2 (Playback)

* Kullanıcı etkileşimi ile player açılır
* Adaptif kalite başlar

---

### 6.2 Poster/Thumbnail Sistemi

Öncelik sırası:

1. Kullanıcı seçimi
2. Otomatik frame
3. Fallback görsel

---

### 6.3 Adaptif Video

* düşük kalite → hızlı başlat
* ağ iyileşirse kalite artır
* buffering minimize edilir

---

## 7. 🧠 Feed Algoritması

### Reels Enjeksiyonu

```text
İlk 30 kart → Reels
Sonra her 40 kart → yeni Reels
```

### Kurallar:

* yalnızca görülen kartlar sayılır
* tekrar içerik minimum
* scroll yönü sistemi bozmaz

---

## 8. 📡 Veri Modeli

### Post

```json
{
  "postId": "",
  "userId": "",
  "contentType": "video | image | text",
  "mediaItems": [],
  "createdAt": ""
}
```

### Media

```json
{
  "mediaType": "video",
  "sourceUrl": "",
  "thumbnailUrl": "",
  "duration": 0
}
```

---

## 9. 🚀 Upload & Processing

### Akış:

1. Upload
2. Metadata extraction
3. Poster generation
4. Storage
5. Feed publish

---

## 10. 👥 Sosyal Dağıtım

* kullanıcı paylaşır
* profiline eklenir
* feed’e eklenir
* takipçilere dağıtılır

---

## 11. 🗺️ Harita Sistemi

### Optimizasyonlar:

* lazy load
* viewport based data
* marker clustering
* cache

---

## 12. ⚙️ State Yönetimi

* draft state
* feed state
* media state
* playback state

---

## 13. 🔄 Navigation Mantığı

* feed → post detail
* reels → reels viewer
* map → dynamic load

---

## 14. ⚠️ Hata Yönetimi

Desteklenen durumlar:

* upload fail
* video işlenemedi
* media load error

Fallback:

* placeholder
* retry
* cache

---

## 15. 🎯 Performans Stratejisi

* lazy rendering
* media defer
* cache layer
* minimal re-render

---

## 16. 🎨 Loading Sistemleri

### Video:

* 3 kart animasyonu

### Feed:

* skeleton card

### Map:

* placeholder map

---

## 17. 🧪 Geliştirici Kuralları

### Yasaklar:

* rounded kullanma
* inline style kullanma
* doğrudan renk kullanma

### Zorunlu:

* token kullan
* component reuse yap
* merkezi CSS kullan

---

## 18. 📈 Gelecek Geliştirmeler

* AI öneri sistemi
* içerik ranking
* video streaming optimizasyonu
* offline mode

---

## 19. 🧾 Sonuç

Bu yapı:

* modüler
* ölçeklenebilir
* performanslı
* kullanıcı odaklı

bir sistem sunar.

---

## 20. 🔥 Final Not

Bu proje:

👉 sadece bir uygulama değil
👉 aynı zamanda **tam bir platform altyapısıdır**

Düşünülen en üst seviye makine ve event altyapısını ayrıntılı görmek için lütfen [ARCHITECTURE.md](ARCHITECTURE.md) dosyasını inceleyiniz.

---
