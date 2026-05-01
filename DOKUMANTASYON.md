# Vitaplatz (Vita) Kapsamlı Başvuru ve Dokümantasyon Rehberi

Vitaplatz, spor dünyasındaki tüm paydaşları tek bir çatı altında toplayan, amatörden profesyonele kadar sporun her seviyesini içine alan **yapay zeka destekli yeni nesil bir spor sosyal ağı ve spor yönetim ekosistemidir.**

## 🎯 Uygulamanın Amacı Nedir?
Vitaplatz'ın temel amacı, sporcuların yeteneklerini küresel çapta sergilemesini sağlamak, spor profesyonelleriyle (antrenörler, gözlemciler, sağlık ekipleri) aralarındaki iletişimi dijitalleştirmek ve spor etkinliklerinin (tesis rezervasyonu, maç organizasyonları, kulüp yönetimi) sorunsuz bir şekilde yürütüleceği bir ekosistem yaratmaktır. Vitaplatz sadece paylaşımların yapıldığı bir yer değil; maçların yapıldığı, transferlerin konuşulduğu, sponsorların oyuncu bulduğu yaşayan bir ekonomidir.

---

## 🛠 Temel Kullanıcı Rolleri
Vitaplatz çoklu kullanıcı mimarisi üzerine kuruludur ve her kullanıcının kendine ait yetkileri ve panelleri vardır:
- **Atlet / Oyuncu (Athlete):** Yeteneklerini sergileyen, maçlara/turnuvalara katılan ve puan/XP kazanan temel kullanıcı.
- **Gözlemci (Scout):** Genç yetenekleri keşfeden, oyuncular hakkında rapor tutan profesyoneller.
- **Antrenör (Coach):** Oyuncuların gelişimini takip eden, taktiksel eğitim veren liderler.
- **Hakem (Referee):** Uygulama üzerinden kurulan maçları onayan, adil oyunu yöneten resmi kişiler.
- **Sağlık Uzmanı (Doctor):** Oyuncuların ve takımların fiziksel durumunu, sakatlıklarını takip eden sağlık ekipleri.
- **Kulüp Yöneticisi (Club Manager):** Kendi kulübünü, kadrosunu ve oyuncularını yöneten idareci.
- **Tesis Yöneticisi (Facility Manager):** Saha/tesis kiralama, rezervasyonları yönetme ve tesis gelirlerini kontrol etme.
- **Etkinlik Sorumlusu (Event Planner):** Turnuvaları ve büyük spor organizasyonlarını planlayan kişiler.
- **Sponsor:** Takımlara veya oyunculara global ölçekte maddi destekte bulunup reklam yapan markalar.
- **Spiker / Medya (Commentator):** Maçları yorumlayan, analiz eden ve canlı yayınlarda spikerlik yapan kullanıcılar.
- **Süper Admin (SuperAdmin):** Platformun tüm denetimlerini ve genel ayarlarını yürüten sistem yetkilisi.

---

## 🚀 A’dan Z’ye Uygulama Özellikleri

### 1. Sosyal Medya ve Etkileşim
* **Ana Akış (Feed):** Oyuncuların, takımların ve kulüplerin fotoğraf, video ve metin bazlı içerikler paylaştığı; yapay zeka sırlamasıyla çalışan ana gönderi duvarı. Yalnızca takip ettiklerinizi değil, ilginizi çekebilecek "AI Scout" destekli içerikleri de gösterir.
* **Keşfet (Explore):** Algoritma tarafından yükselişte olan oyuncuların, popüler gönderilerin ve öne çıkan içeriklerin kategori bazlı olarak sergilendiği bölüm.
* **Reels (Kısa Videolar):** Sporcuların yeteneklerini kısa ve dikey video formatında sergilemesini sağlayan akış. "ReelsCreationOverlay" ile kullanıcılar çektikleri kısa yetenek kliplerine müzik veya filtre ekleyebilir.
* **Hikayeler (Stories):** 24 saat içinde silinen anlık antrenman, maç veya günlük yaşam kesitlerinin paylaşıldığı ekranlar. 
* **Mesajlaşma (MessagingWindow):** Kullanıcıların kendi aralarında birebir ve grup şeklinde anlık iletişim kurabildiği sistem. Kulüp içi yazışmalar ve transfer görüşmeleri buradan yönetilir.

### 2. Spor Yönetimi ve Organizasyon
* **Maçlar (Matches):** Yaklaşan, oynanan veya geçmiş maçların listelendiği, oyuncuların kadroları, skoru ve anlık gelişmeleri takip ettiği bölüm. Maç içi **"Canlı Ses Odaları (Live Voice Room)"** ile seyirciler ve takımlar sesli sohbet edebilir.
* **Tesisler ve Harita (Courts & CourtsMap):** Oyuncuların çevrelerindeki sahaları ve tesisleri görsel bir harita veya liste üzerinden görüp, müsaitlik durumlarına göre **rezervasyon** yapabildikleri arayüz.
* **Turnuvalar (Tournaments):** Tekli (eleme usulü) veya lig usulü turnuvaların oluşturulup, eşleşme ağaçlarıyla (Bracket) takip edildiği organizasyon yapısı.
* **Kulüpler (Clubs):** Oyuncuların takımlarını kurdukları, liglere başvuru yaptıkları yerdir. 

### 3. Ekosistem ve Ekonomi
* **VtCoin Sistemi (Payment Layer):** Vitaplatz’ın kendi dijital puan/para sistemidir. Kullanıcılar (özellikle Sponsor ve Kulüpler), maç biletleri, saha kiralama, turnuva katılım payı veya canlı yayında yetenekli oyunculara hediye göndermek için VtCoin kullanırlar. "Payment" bileşeni üzerinden cüzdana yatırım/çekim işlemleri yönetilir.
* **Canlı Yayın ve Bağış (Live & GiftSheet):** Spor etkinlikleri veya antrenmanlar platform üzerinden canlı yayınlanabilir (LiveStreamOverlay). Seyirciler canlı yayındaki sporculara destek (VtCoin üzerinden "Hediye - Gift") gönderebilir.

### 4. Yapay Zeka (AI) ve Analiz Araçları
* **Pro Hub:** Spor profesyonellerine (Coach & Scout) özel olarak ayrılmış profesyonel havuzdur. Antrenörler oyunculara doğrudan uzman tavsiyesi verebilir.
* **AI Scout / Virtual Coach:** Yapay zeka tabanlı yetenek avcısı ve antrenör modülleridir. Oyuncuların gelişim istatistikleri, maç skorları ve paylaştıkları videolara dayanarak sistem oyuncuları derecelendirir, eksiklerini tespit edip birebir sanal koç tavsiyeleri verir.
* **Kulüp Kimyası (Club Chemistry):** Takım içi oyuncuların veri puanlarına (sinerji, mevkii uyumu, moral) göre takımların başarı oranını hesaplayan algoritma ekranı.

### 5. Oyunlaştırma (Gamification)
* **XP ve Liderlik Tablosu (Leaderboard):** Kullanıcılar platformda aktif oldukça, maç kazandıkça ve izledikleri videolardan, antrenmanlardan XP (Deneyim Puanı) kazanırlar. Şehir, ülke veya branş/mevkii bazında dünyanın en iyi sporcularının listelendiği rekabetçi skor tablolarıdır.
* **Maçın Kahramanı (Match Hero Voting):** Oynanan karşılaşmaların ardından stadyumdaki veya evindeki izleyicilerin "Sahadaki en iyi oyuncuyu" (MVP) canlı oylarla seçtiği modül.

### 6. Profil ve Özel Paneller
* **Gelişmiş Oyuncu Profili (UserProfile):** Kişinin Branşı, Yetenek Puanı (Rank), boy-kilo verileri, favori ayak gibi sadece spora özgü detayları tutan biyografisi. Ayrıca "ProfileHistory" üzerinden yaptığı tüm saha rezervasyonları, maçlar ve "AccountHistory" ile ticari transfer/VtCoin harcamaları şeffafça listelenir.
* **Admin Panelleri (AdminPanels):** Tesis yöneticilerinden hakemlere, sponsorlardan doktorlara kadar platformda görevli her yetkilinin kendi iş süreçlerini yönettiği panellerdir (Ör: Tesis Yöneticisi gelirini ve sahadaki iptal rezervasyonları kolayca bu ekrandan görür).

### 7. Güvenlik, Denetim ve Teknik Altyapı
* **Gelişmiş İzinler (Permissions):** Platform kamera, konum ve mikrofon gibi cihaz donanımlarına kontrollü erişim ister (Ör: Konum: Etraftaki sahalar için, Kamera: Reels/Canlı yayın için).
* **Bildirimler (Notifications):** Maç hatırlatmaları, hakem atamaları, hediye alımları, transfer teklifleri gibi gelişmelerin aktığı zengin bildirim tepsisi.
* **Tema ve UI Kalitesi (Tailwind CSS/Framer Motion):** Uygulama genelinde sporun dinamiğine uygun hareketli ve modern animasyonlar kullanılmıştır. Her tıklama ve sayfa geçişi "Framer Motion" bileşenleri ile akıcıdır.

---

**Özetle Vitaplatz:** Sosyal medyanın bağlanabilirliği ile modern oyunlaştırmanın rekabetini, ve şirket/tesis yönetiminin kurumsallığını tek çatı altında eriten bir platformdur. Kullanıcı spora olan ilgisinin dijitalde tam bir karşılığını bu uygulamada bulur.
